import type { MetadataRoute } from "next";
import { origin } from "./site";
import { tools } from "./tools/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/tools",
    ...tools.map((tool) => "/tools/" + tool.slug),
    "/terms",
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
