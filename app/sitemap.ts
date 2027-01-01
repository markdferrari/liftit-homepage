import type { MetadataRoute } from "next";
import guides from "./exercises/guides.json";
import { origin } from "./site";
import { tools } from "./tools/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/progressive-overload-tracker",
    "/install",
    "/exercises",
    ...guides.map((item) => "/exercises/" + item.slug),
    "/tools",
    ...tools.map((tool) => "/tools/" + tool.slug),
    "/terms",
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
