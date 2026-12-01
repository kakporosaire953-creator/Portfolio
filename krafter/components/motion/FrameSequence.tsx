"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGsap } from "@/lib/animations/gsap/register";
import { motionBudget, onIdle } from "@/lib/motion/budget";

/**
 * FRAME SEQUENCE
 *
 * The KRAFTER portal, scrubbed by one ScrollTrigger. This is the one place on
 * the site that decodes images over the life of a scroll, so it is also the
 * one place that is careful about it:
 *
 *  - a small critical set (first, middle, last) is decoded immediately, so the
 *    sequence is usable before the rest exists;
 *  - the remainder trickles in during idle time, never on the main thread of a
 *    scroll frame;
 *  - only a window of frames around the playhead is kept decoded; anything
 *    further out drops its `src`, which lets the browser reclaim it;
 *  - the canvas is painted in a single rAF, at the sequence's aspect ratio,
 *    cover-fitted, with DPR capped at 2;
 *  - nothing is loaded at all when the motion budget says no (reduced motion,
 *    save-data, low memory) or before the section is within one viewport.
 *
 * The poster is a plain <img> behind the canvas: it is the frame the visitor
 * sees when the sequence is disabled, and the fallback if a decode fails.
 */

type Tier = "desktop" | "mobile";

const tierFor = (): Tier =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
    ? "mobile"
    : "desktop";

const COUNT: Record<Tier, number> = { desktop: 56, mobile: 37 };
const PREFIX = "/sequence/portal";

/** The frames decoded before anything else: start, middle, end. */
const criticalIndices = (count: number) => [0, Math.floor(count / 2), count - 1];

export type FrameSequenceProps = {
  /** Class for the container (the section owns its own sizing). */
  className?: string;
  /** Screen-reader description of the visual; decorative by default. */
  label?: string;
};

export function FrameSequence({ className, label }: FrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<Tier>("desktop");
  const [enabled, setEnabled] = useState(false);

  // The budget is only knowable in the browser; the poster is what SSR ships.
  useEffect(() => {
    const budget = motionBudget();
    setTier(tierFor());
    setEnabled(budget.sequence);

    // The section mounts once, but a narrow viewport that becomes wide (or the
    // reverse) needs the other tier. Reloading the sequence on every resize
    // would be worse than a soft swap, so only the tier boundary matters.
    const mql = window.matchMedia("(max-width: 767px)");
    const onTier = () => setTier(mql.matches ? "mobile" : "desktop");
    mql.addEventListener("change", onTier);
    return () => mql.removeEventListener("change", onTier);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    registerGsap();
    const budget = motionBudget();
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const count = COUNT[tier];
    const srcFor = (index: number) =>
      `${PREFIX}/${tier}/p-${String(index + 1).padStart(3, "0")}.webp`;

    const frames: Array<HTMLImageElement | null> = new Array(count).fill(null);
    const loaded = new Set<number>();
    let disposed = false;
    let painted = -1;
    let pending = -1;
    let raf = 0;

    /* ---- painting -------------------------------------------------------- */

    const paint = (index: number) => {
      const image = frames[index];
      if (!image || !image.complete || image.naturalWidth === 0) return;
      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;
      if (cssWidth === 0 || cssHeight === 0) return;

      // Cover fit, bottom-anchored — identical to the poster's `object-position:
      // 50% 100%`. If these two disagree by a pixel the poster and the first
      // painted frame jump against each other.
      const scale = Math.max(cssWidth / image.naturalWidth, cssHeight / image.naturalHeight);
      const dw = image.naturalWidth * scale;
      const dh = image.naturalHeight * scale;
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.drawImage(image, (cssWidth - dw) / 2, cssHeight - dh, dw, dh);
      painted = index;
      canvas.dataset.ready = "true";
    };

    const schedule = (index: number) => {
      pending = index;
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        if (disposed) return;
        const target = pending;
        if (target === painted) return;
        // The exact frame may not have decoded yet: the nearest decoded one is
        // always better than a blank canvas.
        if (loaded.has(target)) {
          paint(target);
          return;
        }
        let distance = 1;
        while (distance < count) {
          if (loaded.has(target - distance)) {
            paint(target - distance);
            return;
          }
          if (loaded.has(target + distance)) {
            paint(target + distance);
            return;
          }
          distance += 1;
        }
      });
    };

    /* ---- memory window --------------------------------------------------- */

    const keep = (center: number, radius: number) => {
      const lo = center - radius;
      const hi = center + radius;
      for (let index = 0; index < count; index++) {
        const image = frames[index];
        if (!image) continue;
        const inWindow = index >= lo && index <= hi;
        if (inWindow) {
          if (!image.getAttribute("src")) image.src = srcFor(index);
        } else if (image.getAttribute("src")) {
          // Dropping the attribute is what lets the browser free the bitmap;
          // `complete` stays true but `naturalWidth` drops to 0, so the loaded
          // set has to be updated too.
          image.removeAttribute("src");
          loaded.delete(index);
        }
      }
    };

    const ensure = (index: number) => {
      if (index < 0 || index >= count) return;
      let image = frames[index];
      if (!image) {
        image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (disposed) return;
          loaded.add(index);
          if (Math.abs(index - pending) <= 1) schedule(pending);
        };
        frames[index] = image;
      }
      if (!image.getAttribute("src")) image.src = srcFor(index);
    };

    /* ---- loading --------------------------------------------------------- */

    const loadCritical = () => {
      criticalIndices(count).forEach(ensure);
    };

    // Everything else arrives during idle time, in the order the scroll will
    // need it: outwards from the start, so early scroll is always smooth.
    const loadRemaining = () => {
      let index = 0;
      const step = () => {
        if (disposed) return;
        let work = 0;
        while (index < count && work < 4) {
          ensure(index);
          index += 1;
          work += 1;
        }
        if (index < count) stop = onIdle(step);
      };
      let stop = onIdle(step);
      return () => stop();
    };

    /* ---- scroll ---------------------------------------------------------- */

    const state = { frame: 0 };
    const trigger = gsap.to(state, {
      frame: count - 1,
      ease: "none",
      snap: "frame",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.35,
      },
      onUpdate: () => {
        const index = Math.round(state.frame);
        schedule(index);
        keep(index, Math.round(budget.frameCache / 2));
      },
    });

    /* ---- resize ---------------------------------------------------------- */

    let resizeTimer = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      painted = -1;
      if (pending >= 0) schedule(pending);
      else schedule(Math.round(state.frame));
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 140);
    };

    /* ---- the observer defers everything until it is worth doing ---------- */

    resize();
    loadCritical();

    let stopIdle: (() => void) | null = null;
    let started = false;
    const start = () => {
      if (started || disposed) return;
      started = true;
      loadRemaining();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          resize();
          start();
        }
      },
      { rootMargin: "120% 0px" },
    );
    observer.observe(container);

    // Idle is the polite moment to spend the network on a section that is not
    // on screen yet; the observer is the guarantee for a slow first interaction.
    stopIdle = onIdle(start, 2500);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      disposed = true;
      stopIdle?.();
      window.clearTimeout(resizeTimer);
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      trigger.scrollTrigger?.kill();
      trigger.kill();
    };
  }, [enabled, tier]);

  return (
    <div
      ref={containerRef}
      /* The base class carries the element's own ratio and positioning; callers
         pass a modifier. Replacing it instead of composing it meant `.frame-sequence`
         never matched, so `aspect-ratio` was absent and — with the poster and the
         canvas both absolute — the wrapper measured 0px tall. The sequence was
         invisible wherever it was not explicitly sized by a parent. */
      className={className ? `frame-sequence ${className}` : "frame-sequence"}
      data-frame-sequence
      role="img"
      aria-label={label}
    >
      {/* The poster is the sequence's first frame: the static fallback, the
          SSR paint, and the thing that makes a failed decode invisible. */}
      <img
        className="frame-sequence__poster"
        src={`${PREFIX}/poster-${tier}.webp`}
        alt=""
        width={tier === "mobile" ? 720 : 1280}
        height={tier === "mobile" ? 900 : 800}
        decoding="async"
        fetchPriority="high"
      />
      <canvas ref={canvasRef} className="frame-sequence__canvas" aria-hidden="true" />
    </div>
  );
}
