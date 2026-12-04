import { articles, booking, brand, business, contact, faq, landingPages, landingPagesAr, plans, seo, type LandingPage } from "@/content";

/**
 * Search-engine settings in one place.
 *
 * The site stays out of search until launch. Two things must both be true for indexing to switch on: this is the
 * production deployment (`VERCEL_ENV=production`) and `SITE_INDEXABLE=true` is set. Preview deployments, local builds and
 * a production build without the variable all stay `noindex` and `Disallow: /`. The pages are static, so changing the
 * variable needs a new deployment. See docs/progress/0072.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bizqwik.com";
export const isIndexable = process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE === "true";

export const robotsMeta = isIndexable ? { index: true, follow: true } : { index: false, follow: false };

/** Share data for one page (og:url, title, description, card), so an inner page never inherits the home page's. */
export const pageSocial = (title: string, description: string, path: string, locale = "en_EG") => ({
  openGraph: { title, description, siteName: brand.name, type: "website" as const, locale, url: path },
  twitter: { card: "summary_large_image" as const, title, description },
});

const abs = (path: string) => new URL(path, siteUrl).toString();

/** Every page meant to rank, for the sitemap. The style guide (/foundation) is left out on purpose. */
export const sitemapPaths: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: booking.path, priority: 0.8 },
  { path: "/support", priority: 0.5 },
  ...landingPages.map((l) => ({ path: l.path, priority: 0.9 })),
  ...landingPagesAr.map((l) => ({ path: l.path, priority: 0.9 })),
  ...articles.map((a) => ({ path: a.path, priority: 0.4 })),
];

/** Organization + WebSite, on every page. */
export const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: brand.name,
    alternateName: ["بيزكويك"],
    disambiguatingDescription: "Bizqwik (بيزكويك) is management software for fitness studios and gyms in Egypt.",
    url: siteUrl,
    logo: abs("/apple-touch-icon.png"),
    description: seo.description,
    email: contact.email,
    telephone: "+201000401407",
    areaServed: "EG",
    address: { "@type": "PostalAddress", addressLocality: `${business.area}, ${business.city}`, addressCountry: "EG" },
  },
  { "@context": "https://schema.org", "@type": "WebSite", "@id": abs("/#website"), url: siteUrl, name: brand.name, publisher: { "@id": abs("/#organization") }, inLanguage: "en" },
];

/** Home page: the product and its two public prices (Enterprise has no price), and the FAQ, from the same content the page shows. */
export const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    description: seo.description,
    url: siteUrl,
    publisher: { "@id": abs("/#organization") },
    offers: plans
      .filter((p) => p.priceEgpMonthly !== null)
      .map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.summary,
        priceCurrency: "EGP",
        price: p.priceEgpMonthly,
        priceSpecification: { "@type": "UnitPriceSpecification", price: p.priceEgpMonthly, priceCurrency: "EGP", unitCode: "MON", valueAddedTaxIncluded: false },
      })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  },
];

/** Canonical plus hreflang for a landing page and its twin in the other language (each page lists both, and itself). */
export const landingAlternates = (page: LandingPage) => {
  const en = page.lang === "en" ? page.path : page.altPath;
  const ar = page.lang === "ar" ? page.path : page.altPath;
  return { canonical: page.path, languages: { en, ar, "x-default": en } };
};

/** A landing page: its FAQ and a breadcrumb, from the same content the page shows. */
export const pageJsonLd = (page: LandingPage) => [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: brand.name, item: abs("/") },
      { "@type": "ListItem", position: 2, name: page.h1, item: abs(page.path) },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: page.lang,
    mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  },
];
