"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const release = process.env.NEXT_PUBLIC_EXERCISE_MANIFEST ?? "";
const enabled =
  /^https:\/\/[a-z0-9]+\.cloudfront\.net\/exercises\/releases\/[a-f0-9]{64}\.json$/.test(
    release,
  ) ||
  (process.env.NODE_ENV === "development" &&
    /^http:\/\/127\.0\.0\.1:4174\/exercises\/releases\/[a-f0-9]{64}\.json$/.test(
      release,
    ));

let request: Promise<Record<string, unknown>> | undefined;

export default function ExerciseMedia({
  id,
  name,
  thumbnail = false,
}: {
  id: string;
  name: string;
  thumbnail?: boolean;
}) {
  const [revisions, setRevisions] = useState<Record<string, unknown>>({});
  const [failed, setFailed] = useState("");
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    request ??= fetch(release, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
    }).then(async (res) => {
      if (!res.ok) throw new Error("Media unavailable");
      return (await res.json()) ?? {};
    });
    request
      .then((data) => {
        if (active) setRevisions(data);
      })
      .catch(() => {
        request = undefined;
      });
    return () => {
      active = false;
    };
  }, []);
  const version = revisions[id];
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
