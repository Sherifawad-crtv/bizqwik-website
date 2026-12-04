import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/seo";

/** Closed to every crawler until launch (see lib/seo.ts); at launch: everything open except the internal style guide, and the sitemap. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/foundation"] }, sitemap: `${siteUrl}/sitemap.xml` };
}
