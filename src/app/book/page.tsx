import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { booking, business, contact } from "@/content";
import { pageSocial } from "@/lib/seo";
import { BookingFrame } from "./BookingFrame";

export const metadata: Metadata = {
  title: "Book a call | Bizqwik",
  description: "Pick a time to talk to Bizqwik about your studio.",
  alternates: { canonical: "/book" },
  ...pageSocial("Book a call | Bizqwik", "Pick a time to talk to Bizqwik about your studio.", "/book"),
};

const COVER = ["A walk through the apps", "Which plan fits your studio", "How setup works"];

/** Our own booking page: the Zoho Calendar slot booking embedded in a Bizqwik frame, with the phone and email as a fallback. */
export default function BookPage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1280px] flex-col px-4 pb-4 text-ink sm:px-6">
      {/* Open the connection to Zoho while the page itself renders. */}
      <link rel="preconnect" href="https://calendar.zoho.com" />
      <link rel="dns-prefetch" href="https://calendar.zoho.com" />
      <header className="flex h-[68px] shrink-0 items-center justify-between">
        <Link href="/" aria-label="Bizqwik, back to home">
          <Image src="/brand/wordmark.png" alt="Bizqwik" width={1712} height={396} priority sizes="150px" className="h-[30px] w-auto" />
        </Link>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-full border border-line bg-surface px-4 text-[15px] font-semibold text-ink transition-colors duration-(--dur-fast) ease-standard hover:bg-sunken"
        >
          Back to home
        </Link>
      </header>

      <main id="main" className="grid flex-1 gap-4 lg:grid-cols-[minmax(0,360px)_1fr]">
        <section className="flex flex-col rounded-[28px] border border-line bg-surface p-6 lg:p-8" aria-labelledby="book-title">
          <h1 id="book-title" className="font-display text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.05] tracking-[-.012em]">
            Book a call
          </h1>
          <p className="mt-3 text-[17px] leading-snug text-ink-muted">Pick a time. We&apos;ll walk you through the apps and set up your studio with you.</p>

          <p className="mt-8 font-mono text-label font-bold uppercase text-ink-muted">We cover</p>
          <ul className="mt-3 grid gap-2.5 text-[17px] font-semibold">
            {COVER.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-[16px] bg-paper px-4 py-3">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-primary" />
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line pt-6 lg:mt-auto">
            <p className="text-[15px] text-ink-muted">Prefer to talk now?</p>
            <a href={contact.phoneHref} className="mt-2 flex min-h-11 items-center text-[19px] font-bold text-ink">
              {contact.phoneDisplay}
            </a>
            <a href={contact.emailHref} className="flex min-h-11 items-center text-[17px] font-semibold text-ink-muted hover:text-ink">
              {contact.email}
            </a>
            <p className="mt-2 text-[14px] text-ink-muted">{business.oneLine}</p>
            <a href={booking.embedUrl} target="_blank" rel="noreferrer" className="mt-3 hidden min-h-11 items-center text-[14px] font-semibold text-ink-muted underline underline-offset-4 hover:text-ink lg:inline-flex">
              Calendar not showing? Open it in a new tab
            </a>
          </div>
        </section>

        {/* The booking widget fills this frame; it scrolls inside it. */}
        <section aria-label="Choose a time" className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-line bg-surface lg:min-h-0">
          <BookingFrame src={booking.embedUrl} title="Book a call with Bizqwik" />
        </section>
      </main>
    </div>
  );
}
