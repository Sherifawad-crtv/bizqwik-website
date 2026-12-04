import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Box, Container } from "@/components/layout/layout";
import { Button } from "@/components/ui/Button";
import { brand, business, contact, cta, landingPages, landingPagesAr, type LandingPage as Page } from "@/content";
import { pageJsonLd } from "@/lib/seo";

const YEAR = new Date().getFullYear();
const foot = "inline-flex min-h-11 items-center font-medium text-white/80 transition-colors duration-(--dur-instant) ease-standard hover:text-white";

/** A search landing page (content/landing.ts): same paper, boxes and buttons as the home page, plain server HTML so every word is crawlable. */
export function LandingPage({ page }: { page: Page }) {
  const ar = page.lang === "ar";
  const same = ar ? landingPagesAr : landingPages;
  const others = same.filter((l) => l.slug !== page.slug);
  const { ui } = page;
  /* Arabic: Cairo first, no negative tracking (it breaks the letter joins), taller lines. */
  const disp = ar ? "font-extrabold leading-[1.25]" : "font-display font-extrabold leading-[1.05] tracking-[-.012em]";
  return (
    <main id="main" lang={page.lang} dir={ar ? "rtl" : "ltr"} style={ar ? { fontFamily: "var(--font-cairo), var(--font-sans)" } : undefined} className="pb-(--gutter)">
      <JsonLd data={pageJsonLd(page)} />
      <Container>
        <header className="flex h-[72px] items-center justify-between">
          <Link href="/" aria-label={ui.homeLabel} className="block">
            <Image src="/brand/wordmark.png" alt="Bizqwik" width={400} height={110} className="h-9 w-auto" priority />
          </Link>
          <Button href={cta.nav.href}>{ui.talk}</Button>
        </header>

        <section className="pb-16 pt-12 lg:pb-24 lg:pt-20">
          <p className="text-[15px] font-semibold text-ink-muted">{page.eyebrow}</p>
          <h1 className={`mt-4 max-w-[900px] ${disp} text-[clamp(2.25rem,1.2rem+3.6vw,4.25rem)] text-balance`}>{page.h1}</h1>
          <p className="mt-6 max-w-[640px] text-[19px] leading-relaxed text-ink-muted">{page.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={cta.primary.href}>{ui.talk}</Button>
            <Button href="/#plans" variant="secondary">
              {ui.seePlans}
            </Button>
          </div>
        </section>

        <section aria-labelledby="what-title" className="pb-16 lg:pb-24">
          <h2 id="what-title" className={`${disp} text-[clamp(1.75rem,1.1rem+2vw,2.75rem)]`}>
            {ui.whatHeading}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {page.sections.map((s) => (
              <li key={s.heading}>
                <Box className="h-full p-6 lg:p-8">
                  <h3 className="text-[22px] font-bold leading-tight tracking-[-.01em]">{s.heading}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink-muted">{s.text}</p>
                </Box>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="plan-title" className="pb-16 lg:pb-24">
          <Box tone="paper" className="p-6 lg:p-10">
            <h2 id="plan-title" className={`${disp} text-[clamp(1.5rem,1rem+1.6vw,2.25rem)]`}>
              {page.forWho.heading}
            </h2>
            <p className="mt-4 max-w-[760px] text-[17px] leading-relaxed">{page.forWho.text}</p>
            <Link href="/#plans" className="mt-5 inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">
              {ui.seePlans}
            </Link>
          </Box>
        </section>

        <section aria-labelledby="faq-title" className="pb-16 lg:pb-24">
          <h2 id="faq-title" className={`${disp} text-[clamp(1.75rem,1.1rem+2vw,2.75rem)]`}>
            {ui.faqHeading}
          </h2>
          <ul className="mt-8 border-t border-line">
            {page.faq.map((f) => (
              <li key={f.question} className="border-b border-line py-6">
                <h3 className="text-[19px] font-bold leading-snug tracking-[-.01em]">{f.question}</h3>
                <p className="mt-2 max-w-[760px] text-[17px] leading-relaxed text-ink-muted">{f.answer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="talk-title">
          <div className="rounded-[40px] bg-ink px-6 pb-8 pt-14 text-white lg:px-16 lg:pt-20">
            <h2 id="talk-title" className={`max-w-[900px] ${disp} text-[clamp(2rem,1rem+3vw,3.5rem)] text-balance`}>
              {ui.closing}
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={contact.phoneHref} dir="ltr">{contact.phoneDisplay}</Button>
              <Button href={contact.emailHref} variant="secondary" dir="ltr">
                {contact.email}
              </Button>
            </div>
            <footer className="mt-14 grid items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-[15px] text-white/60 md:grid-cols-3">
              <span dir="ltr" className="md:text-start">
                © {YEAR} {brand.name}
              </span>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 md:justify-center">
                <Link href="/" className={foot}>
                  {ui.footerHome}
                </Link>
                {others.map((o) => (
                  <Link key={o.slug} href={o.path} className={foot}>
                    {o.navLabel}
                  </Link>
                ))}
                <Link href={page.altPath} hrefLang={ar ? "en" : "ar"} lang={ar ? "en" : "ar"} className={foot}>
                  {page.altLabel}
                </Link>
                <Link href="/support" className={foot}>
                  {ui.footerSupport}
                </Link>
              </nav>
              <span className="md:text-end">{business.oneLine}</span>
            </footer>
          </div>
        </section>
      </Container>
    </main>
  );
}
