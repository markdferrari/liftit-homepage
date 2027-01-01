"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { appUrl } from "./site";
import { tools } from "./tools/catalog";

export function count(
  action: "calculator_completed" | "open_app_clicked" | "page_view",
) {
  if (
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return;
  const path = window.location.pathname;
  const page = [
    "/exercises",
    "/install",
    "/progressive-overload-tracker",
  ].includes(path)
    ? path.slice(1)
    : path.startsWith("/exercises/")
      ? "exercise-guide"
      : path === "/"
        ? "home"
        : path === "/tools"
          ? "tools"
          : tools.find((tool) => path === "/tools/" + tool.slug)?.slug;
  if (!page || process.env.NODE_ENV !== "production") return;
  void fetch(`/_events/${action}/${page}`, {
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

export function Metrics() {
  const path = usePathname();
  useEffect(() => {
    count("page_view");
    function onClick(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest("a")?.getAttribute("href") === appUrl
      ) {
        count("open_app_clicked");
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);
  return null;
}
