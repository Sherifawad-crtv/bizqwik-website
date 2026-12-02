"use client";

import { useEffect, useState } from "react";

/** After the frame's `load` event Zoho's widget still has to draw its calendar, so the spinner stays a moment longer. */
const SETTLE_MS = 1200;
/** How long before the placeholder also offers the booking page in a new tab. */
const SLOW_MS = 7000;

/**
 * The Zoho slot booking, loaded at once (no lazy loading: it is the whole point of the page) under a loading
 * placeholder with a spinner, so the card is never blank while Zoho's widget starts up. The placeholder fades away once
 * the frame has loaded and had a moment to draw (the frame is on another origin, so its `load` is the only signal).
 */
export function BookingFrame({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setSlow(true), SLOW_MS);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const t = window.setTimeout(() => setReady(true), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [loaded]);

  return (
    <>
      <iframe src={src} title={title} onLoad={() => setLoaded(true)} className="absolute inset-0 size-full border-0" />
      <div
        role="status"
        aria-live="polite"
        aria-hidden={ready}
        className={`absolute inset-0 grid place-items-center bg-surface p-6 text-center transition-opacity duration-(--dur-slow) ease-standard ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <div className="flex flex-col items-center gap-4">
          <span aria-hidden className="size-10 animate-spin rounded-full border-[3px] border-primary-tint-strong border-t-primary motion-reduce:animate-none" />
          <p className="text-[17px] font-semibold">Loading the calendar…</p>
          {slow && !ready && (
            <a href={src} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4">
              Taking long? Open it in a new tab
            </a>
          )}
        </div>
      </div>
    </>
  );
}
