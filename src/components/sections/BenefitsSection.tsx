import Image from "next/image";
import { Box, Container } from "@/components/layout/layout";
import { benefits } from "@/content";

/**
 * One 3D clay render per card, in the order of `benefits` in content/sections.ts (check-in, payment, who's coming,
 * numbers). Files live in public/illustrations, 1280 x 960 WebP with a transparent background, taken from the "Website" page of the Bizqwik Launch Visuals Figma file, so they sit straight on the card. `unoptimized`: they are already WebP (quality 95, lossless alpha), and the image optimizer would re-encode them at quality 75.
 */
const ART = [
  { src: "/illustrations/benefit-checkin.webp", width: 1280, height: 960, alt: "A clay QR code with a checkmark and a dumbbell, for member check-in" },
  { src: "/illustrations/benefit-payment.webp", width: 1280, height: 960, alt: "A clay wallet, card and coins, for taking payment" },
  { src: "/illustrations/benefit-roster.webp", width: 1280, height: 960, alt: "A clay calendar with three people, for the class roster" },
  { src: "/illustrations/benefit-numbers.webp", width: 1280, height: 960, alt: "A clay bar chart with a rising arrow, for revenue and numbers" },
];

/** Section 4 of the outline: four outlined cards, each a title, a line and a 3D illustration. */
export function BenefitsSection() {
  return (
    <section id="benefits" aria-label="Why Bizqwik" className="py-4 lg:py-6">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <li key={b.title} data-reveal>
              <Box className="flex h-full flex-col p-6 lg:p-8">
                <h3 className="font-display text-[28px] font-extrabold leading-tight tracking-[-.012em]">{b.title}</h3>
                <p className="mt-3 max-w-md text-[17px] leading-snug text-ink-muted">{b.line}</p>
                <div className="mt-6 flex flex-1 items-end">
                  <Image {...ART[i]} unoptimized className="h-auto w-full" />
                </div>
              </Box>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
