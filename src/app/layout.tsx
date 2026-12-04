import type { Metadata, Viewport } from "next";
import { Motion } from "@/motion/Motion";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { bricolage, caveat, cairo, spaceMono, urbanist } from "./fonts";
import { JsonLd } from "@/components/JsonLd";
import { brand, seo } from "@/content";
import { robotsMeta, siteJsonLd, siteUrl } from "@/lib/seo";
import "../styles/globals.css";

export const metadata: Metadata = {
  // The production origin: canonicals, share images and the sitemap are absolute URLs built from it (lib/seo.ts).
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  icons: {
    icon: [
      /* Google shows a site icon in results only if it is a square, at least 48 px and a multiple of 48 (48, 96, 144...). */
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { title: seo.title, description: seo.description, siteName: brand.name, type: "website", locale: "en_EG" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  // Closed until launch; opens with SITE_INDEXABLE=true on the production deployment (lib/seo.ts).
  robots: robotsMeta,
};

export const viewport: Viewport = {
  themeColor: "#F3F2EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${urbanist.variable} ${bricolage.variable} ${spaceMono.variable} ${caveat.variable} ${cairo.variable}`}>
      <body>
        <JsonLd data={siteJsonLd} />
        <SmoothScroll />
        <Motion />
        {children}
        {/* Phones: the page fades into the paper colour over the last 72px above the browser's bottom bar (the theme colour), so content no longer ends in a hard edge; the same low-to-high opacity as the status bar at the top. */}
        <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[72px] bg-gradient-to-b from-transparent to-paper lg:hidden" />
      </body>
    </html>
  );
}
