import type { MetadataRoute } from "next";
import { sitemapPaths, siteUrl } from "@/lib/seo";

/** Only the pages meant to rank. No `lastModified`: these are static pages and a made-up date (the build time) would teach crawlers to ignore the field. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map(({ path, priority }) => ({ url: new URL(path, siteUrl).toString(), priority }));
}
