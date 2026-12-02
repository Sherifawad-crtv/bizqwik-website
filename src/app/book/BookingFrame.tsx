"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";

const DESKTOP = "(min-width: 1024px) and (hover: hover)";
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const desktopMode = () => (window.matchMedia(DESKTOP).matches ? ("embed" as const) : ("link" as const));

/** After the frame's `load` event Zoho's widget still has to draw its calendar, so the spinner stays a moment longer. */
const SETTLE_MS = 1200;
/** How long before the placeholder also offers the booking page in a new tab. */
const SLOW_MS = 7000;

/**
 * The Zoho slot booking, loaded at once (no lazy loading: it is the whole point of the page) under a loading
 * placeholder with a spinner, so the card is never blank while Zoho's widget starts up. The placeholder fades away once
 * the frame has loaded and had a moment to draw (the frame is on another origin, so its `load` is the only signal).
 *
 * Phones and tablets do not get the embed: on iOS Safari (and other browsers that block third-party cookies) Zoho's
 * widget answers "Access denied" inside a frame. There the card is a clear button that opens the same booking page
 * on its own, where it works. The frame is only loaded on desktop browsers with a mouse.
 */
export function BookingFrame({ src, title }: { src: string; title: string }) {
  const mode = useSyncExternalStore(subscribeDesktop, desktopMode, () => "checking" as const);

  if (mode === "link") {
    return (
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div className="flex max-w-sm flex-col items-center gap-5">
          <h2 className="text-[26px] font-extrabold leading-tight tracking-[-.02em]">Pick a time on our calendar</h2>
          <p className="text-[17px] leading-snug text-ink-muted">The calendar opens on its own page. Choose a slot and you&apos;re booked.</p>
          <Button href={src} target="_blank" rel="noreferrer" size="lg">
            Choose a time
          </Button>
        </div>
      </div>
    );
  }
  return <Embed src={src} title={title} checking={mode === "checking"} />;
}

function Embed({ src, title, checking }: { src: string; title: string; checking: boolean }) {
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
      {!checking && <iframe src={src} title={title} onLoad={() => setLoaded(true)} className="absolute inset-0 size-full border-0" />}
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
