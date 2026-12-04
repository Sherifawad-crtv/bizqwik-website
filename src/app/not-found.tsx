import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { microcopy } from "@/content";

export const metadata: Metadata = { title: "Page not found | Bizqwik", robots: { index: false, follow: false } };

/** Unknown addresses answer with a real 404 (Next.js sets the status) and this page. */
export default function NotFound() {
  return (
    <main id="main" className="mx-auto grid min-h-dvh max-w-xl place-items-center px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.05] tracking-[-.02em]">{microcopy.notFound}</h1>
        <Button href="/">Back to Bizqwik</Button>
        <Link href="/support" className="text-[15px] font-semibold underline underline-offset-4">
          Support
        </Link>
      </div>
    </main>
  );
}
