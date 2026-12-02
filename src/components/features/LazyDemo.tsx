"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from "react";
import type { FeatureId } from "@/content";
import { isLite } from "@/motion/device";

/*
 * The four phone scenes are most of the page's DOM and code, and sit far below the first screen. They are split into
 * their own chunks and mounted only when their row is about to scroll into view (one screen early), so first load
 * hydrates and lays out a fraction of the page: that is what keeps older phones responsive. Each panel is a fixed
 * size, so mounting a scene later moves nothing.
 */
const SCENES: Record<FeatureId, React.LazyExoticComponent<ComponentType>> = {
  business: lazy(() => import("./business-app").then((m) => ({ default: m.BusinessPhone }))),
  frontdesk: lazy(() => import("./frontdesk-app").then((m) => ({ default: m.FrontDeskPhone }))),
  coaches: lazy(() => import("./coach-app").then((m) => ({ default: m.CoachPhone }))),
  clients: lazy(() => import("./brand-app").then((m) => ({ default: m.BrandPhone }))),
};

/** Rendered inside the Suspense boundary after the scene, so it runs only once the scene is in the DOM. */
function Ready({ onReady }: { onReady: () => void }) {
  const latest = useRef(onReady);
  useEffect(() => latest.current(), []);
  return null;
}

/** On capable devices the scenes also mount in the background once the page has settled, one per idle period, so the cost is not paid mid-scroll. */
const IDLE_AFTER_MS = 3500;
const IDLE_STEP_MS = 1800;

export function LazyDemo({ id, order, onMounted }: { id: FeatureId; order: number; onMounted: (panel: HTMLElement) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || mount) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(el);
    let timer: number | undefined;
    if (!isLite()) {
      const mountWhenIdle = () => {
        const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
        idle(() => setMount(true));
      };
      timer = window.setTimeout(mountWhenIdle, IDLE_AFTER_MS + order * IDLE_STEP_MS);
    }
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [mount, order]);

  const Scene = SCENES[id];
  return (
    <div ref={box}>
      {mount && (
        <Suspense fallback={null}>
          <Scene />
          <Ready onReady={() => box.current && onMounted(box.current.closest<HTMLElement>("[data-panel]")!)} />
        </Suspense>
      )}
    </div>
  );
}
