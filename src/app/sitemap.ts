import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/seo";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries.map((entry) => ({
    url: `${site.url}${entry.path === "/" ? "/" : entry.path}`,
    changeFrequency: entry.path === "/" ? "weekly" : "monthly",
    priority: entry.priority,
  }));
}
