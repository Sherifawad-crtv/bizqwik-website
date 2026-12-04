import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Box, Container } from "@/components/layout/layout";
import { Button } from "@/components/ui/Button";
import { brand, business, contact, cta, landingPages, type LandingPage as Page } from "@/content";
import { pageJsonLd } from "@/lib/seo";

const YEAR = new Date().getFullYear();
const foot = "inline-flex min-h-11 items-center font-medium text-white/80 transition-colors duration-(--dur-instant) ease-standard hover:text-white";

/** A search landing page (content/landing.ts): same paper, boxes and buttons as the home page, plain server HTML so every word is crawlable. */
export function LandingPage({ page }: { page: Page }) {
  const others = landingPages.filter((l) => l.slug !== page.slug);
  return (
    <main id="main" className="pb-(--gutter)">
      <JsonLd data={pageJsonLd(page)} />
      <Container>
        <header className="flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="Bizqwik home" className="block">
            <Image src="/brand/wordmark.png" alt="Bizqwik" width={400} height={110} className="h-9 w-auto" priority />
          </Link>
          <Button href={cta.nav.href}>{cta.nav.label}</Button>
        </header>

        <section className="pb-16 pt-12 lg:pb-24 lg:pt-20">
          <p className="text-[15px] font-semibold text-ink-muted">{page.eyebrow}</p>
          <h1 className="mt-4 max-w-[900px] font-display text-[clamp(2.25rem,1.2rem+3.6vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-.012em] text-balance">{page.h1}</h1>
          <p className="mt-6 max-w-[640px] text-[19px] leading-relaxed text-ink-muted">{page.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={cta.primary.href}>{cta.primary.label}</Button>
            <Button href="/#plans" variant="secondary">
              {cta.secondary.label}
            </Button>
          </div>
        </section>

        <section aria-labelledby="what-title" className="pb-16 lg:pb-24">
          <h2 id="what-title" className="font-display text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-.012em]">
            What your studio gets.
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
            <h2 id="plan-title" className="font-display text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] font-extrabold leading-[1.1] tracking-[-.012em]">
              {page.forWho.heading}
            </h2>
            <p className="mt-4 max-w-[760px] text-[17px] leading-relaxed">{page.forWho.text}</p>
            <Link href="/#plans" className="mt-5 inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">
              See the plans
            </Link>
          </Box>
        </section>

        <section aria-labelledby="faq-title" className="pb-16 lg:pb-24">
          <h2 id="faq-title" className="font-display text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-.012em]">
            Questions studio owners ask.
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
            <h2 id="talk-title" className="max-w-[900px] font-display text-[clamp(2rem,1rem+3vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-.012em] text-balance">
              We set up your studio with you.
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={contact.phoneHref}>{contact.phoneDisplay}</Button>
              <Button href={contact.emailHref} variant="secondary">
                {contact.email}
              </Button>
            </div>
            <footer className="mt-14 grid items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-[15px] text-white/60 md:grid-cols-3">
              <span>
                © {YEAR} {brand.name}
              </span>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 md:justify-center">
                <Link href="/" className={foot}>
                  Bizqwik
                </Link>
                {others.map((o) => (
                  <Link key={o.slug} href={o.path} className={foot}>
                    {o.eyebrow.replace("For ", "")[0].toUpperCase() + o.eyebrow.replace("For ", "").slice(1)}
                  </Link>
                ))}
                <Link href="/support" className={foot}>
                  Support
                </Link>
              </nav>
              <span className="md:text-right">{business.oneLine}</span>
            </footer>
          </div>
        </section>
      </Container>
    </main>
  );
}
