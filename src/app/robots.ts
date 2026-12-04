import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/seo";

/** Closed to every crawler until launch (see lib/seo.ts); at launch: everything open and the sitemap. The internal style guide (/foundation) is kept out with its own `noindex`: a robots block would stop crawlers from ever reading that tag. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
