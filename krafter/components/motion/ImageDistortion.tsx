"use client";

import { useEffect, useRef } from "react";
import { motionBudget } from "@/lib/motion/budget";
import { hasFinePointer } from "@/lib/motion/pointer";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/**
 * IMAGE DISTORTION — a liquid surface that follows the pointer.
 *
 * **Why an SVG filter and not Three.js.** The obvious route is a plane with a
 * fragment shader. It also means one WebGL context per image, or a pooled
 * renderer that has to stay resident on every route that shows a picture. On
 * this site that pushed `/projets` from 209 kB to roughly 660 kB of first-load
 * JavaScript — paid on a phone, for an effect that does nothing at all on a
 * touch screen. So the displacement is done with `feTurbulence` +
 * `feDisplacementMap`, which the compositor already rasterises on the GPU, and
 * every image on the page shares **one** primitive. The cost is a filter chain
 * that only exists while the pointer is inside the frame.
 *
 * **How the movement reads as liquid rather than as a wobble.** A turbulence
 * field is static; what makes water water is that the field drifts while its
 * strength rises and falls. So the animation runs on a `requestAnimationFrame`
 * loop that is re-based every few frames (turbulence is not free to re-seed) and
 * interpolates the displacement scale towards a target set by pointer speed:
 * - slow pointer → small scale, nearly invisible;
 * - fast pointer → larger scale, so the surface reacts to *gesture*, not just
 *   to presence;
 * - pointer leaves → scale eases to 0 and the filter is lifted entirely.
 *
 * **What it refuses to do.** No glitch, no tearing, no permanent warping: the
 * scale is capped well under the point where a screenshot stops being readable,
 * the image keeps its real `src`, and nothing here is ever the only copy of the
 * visual. Reduced motion, coarse pointers, save-data and weak devices get the
 * plain image with no filter attached at all.
 */

export function ImageDistortion({
  children,
  /** 0–1. How strong the displacement is allowed to get. */
  strength = 0.5,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced) return;
    if (!motionBudget().pointer) return;
    if (!hasFinePointer()) return;
    // `feDisplacementMap` is one of the few SVG filters with a real per-frame
    // cost. If the browser has no GPU-accelerated filter path there is nothing
    // to gain and a stutter to lose.
    if (!supportsFilter()) return;

    const scope = scopeRef.current;
    const media = scope?.querySelector<HTMLElement>("[data-distort-media]");
    const filter = scope?.querySelector<SVGFilterElement>("filter");
    const turbulence = filter?.querySelector<SVGFETurbulenceElement>("feTurbulence");
    const displacement = filter?.querySelector<SVGFEDisplacementMapElement>("feDisplacementMap");
    if (!scope || !media || !filter || !turbulence || !displacement) return;

    const id = filter.id;
    const maxScale = 26 * strength;
    // Snapshot the inert values so the cleanup is exact, not approximate.
    const restScale = displacement.getAttribute("scale") ?? "0";
    const restSeed = turbulence.getAttribute("baseFrequency") ?? "0.008 0.012";

    let target = 0;
    let current = 0;
    let seedTimer = 0;
    let frame = 0;
    let visible = false;
    let lastPointer = { x: 0, y: 0, t: 0 };
    let lastX = 0;

    const apply = () => {
      media.style.filter = current > 0.2 ? `url(#${id})` : "";
    };

    const loop = () => {
      frame = 0;
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.05) current = target;

      if (current <= 0.2) {
        // Nothing to show: lift the filter and stop the loop entirely. This is
        // the difference between an idle page and an idle page burning a frame
        // callback per image.
        if (media.style.filter) media.style.filter = "";
        return;
      }

      displacement.setAttribute("scale", current.toFixed(2));
      // Horizontal drift only: a vertical drift makes text in a screenshot
      // ripple, a horizontal one reads as a surface passing under the glass.
      lastX += 0.35;
      turbulence.setAttribute("baseFrequency", `${(0.008 + Math.sin(lastX / 90) * 0.002).toFixed(4)} 0.012`);

      if (current !== target || Math.abs(current - target) > 0.05) frame = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onEnter = () => {
      visible = true;
      target = maxScale * 0.35;
      apply();
      kick();
      // Re-seeding costs a filter rebuild; three times a second is enough for
      // the surface to feel alive and cheap enough to leave the main thread free.
      seedTimer = window.setInterval(() => {
        if (!visible) return;
        turbulence.setAttribute("seed", String(Math.floor(Math.random() * 90) + 1));
      }, 320);
    };

    const onMove = (event: PointerEvent) => {
      if (!visible) return;
      const now = performance.now();
      const dt = Math.max(now - lastPointer.t, 16);
      const speed = Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y) / dt;
      lastPointer = { x: event.clientX, y: event.clientY, t: now };
      // Capped so a violent flick cannot tear the picture apart.
      target = Math.min(maxScale, maxScale * 0.3 + speed * maxScale * 1.6);
      kick();
    };

    const onLeave = () => {
      visible = false;
      target = 0;
      window.clearInterval(seedTimer);
      kick();
    };

    scope.addEventListener("pointerenter", onEnter, { passive: true });
    scope.addEventListener("pointermove", onMove, { passive: true });
    scope.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      scope.removeEventListener("pointerenter", onEnter);
      scope.removeEventListener("pointermove", onMove);
      scope.removeEventListener("pointerleave", onLeave);
      window.clearInterval(seedTimer);
      if (frame) cancelAnimationFrame(frame);
      displacement.setAttribute("scale", restScale);
      turbulence.setAttribute("baseFrequency", restSeed);
      media.style.filter = "";
    };
  }, [reduced, strength]);

  return (
    <span className={className} ref={scopeRef}>
      {/* Zero-size, off-canvas filter definition. `color-interpolation-filters`
          is forced to sRGB: the default linearRGB path washes the image out. */}
      <svg className="distort-defs" aria-hidden="true" focusable="false" width="0" height="0">
        <filter id="krafter-distort" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </svg>
      {children}
    </span>
  );
}

/** Does this browser have a usable SVG filter pipeline? */
function supportsFilter(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  if (!("SVGFEDisplacementMapElement" in window)) return false;
  // A cheap probe: create the element, apply the filter, and see whether the
  // style was accepted. Browsers that ignore the property (or refuse filters on
  // the ground of cost) return an empty string, and we skip the whole effect.
  const probe = document.createElement("div");
  probe.style.filter = "url(#krafter-probe)";
  return probe.style.filter !== "";
}
