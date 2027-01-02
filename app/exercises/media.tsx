"use client";

import Image from "next/image";
import { useSyncExternalStore, useState } from "react";

const configured = process.env.NEXT_PUBLIC_EXERCISE_MANIFEST ?? "";
const enabled =
  /^https:\/\/cdn\.liftit\.fit\/exercises\/(?:current|releases\/[a-f0-9]{64})\.json$/.test(configured) ||
  /^https:\/\/[a-z0-9]+\.cloudfront\.net\/exercises\/releases\/[a-f0-9]{64}\.json$/.test(
    configured,
  ) ||
  (process.env.NODE_ENV === "development" &&
    /^http:\/\/127\.0\.0\.1:4174\/exercises\/releases\/[a-f0-9]{64}\.json$/.test(
      configured,
    ));

const release = enabled ? configured : "";
type Revisions = Record<string, unknown>;
const empty: Revisions = {};
let revisions = empty;
let loading = false;
let refreshed = 0;
const listeners = new Set<() => void>();

async function refresh() {
  if (!release || loading || document.visibilityState === "hidden") return;
  if (refreshed && (!release.endsWith("/current.json") || Date.now() - refreshed < 300_000)) return;
  loading = true;
  try {
    const response = await fetch(release, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
    });
    if (!response.ok) throw new Error("Media unavailable");
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid release");
    revisions = data as Revisions;
    refreshed = Date.now();
  } catch {
    revisions = empty;
    refreshed = 0;
  } finally {
    loading = false;
    for (const notify of listeners) notify();
  }
}

function subscribe(notify: () => void) {
  if (!release) return () => {};
  if (!listeners.size) document.addEventListener("visibilitychange", refresh);
  listeners.add(notify);
  void refresh();
  return () => {
    listeners.delete(notify);
    if (!listeners.size) document.removeEventListener("visibilitychange", refresh);
  };
}

const snapshot = () => revisions;
const serverSnapshot = () => empty;

export default function ExerciseMedia({
  id,
  name,
  thumbnail = false,
}: {
  id: string;
  name: string;
  thumbnail?: boolean;
}) {
  const map = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [failed, setFailed] = useState("");
  const version = map[id];
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) return null;
  if (typeof version !== "string" || !/^[a-f0-9]{64}$/.test(version))
    return null;
  const path = new URL(release).origin + "/exercises/" + id + "/" + version;
  const poster = path + "/poster.webp";
  if (failed === poster) return null;
  if (thumbnail || failed === path)
    return (
      <Image
        className={thumbnail ? "movement-thumb" : "movement-player"}
        unoptimized
        width={720}
        height={720}
        alt={thumbnail ? "" : name + " starting position"}
        src={poster}
        onError={() => setFailed(poster)}
      />
    );
  return (
    <video
      key={path}
      className="movement-player"
      aria-label={name + " demonstration"}
      playsInline
      controls
      preload="none"
      poster={poster}
      src={path + "/clip.mp4"}
      onError={() => setFailed(path)}
    />
  );
}
