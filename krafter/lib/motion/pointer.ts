"use client";

/**
 * POINTER CAPABILITY — one question, asked the same way everywhere.
 *
 * The obvious probe is `(hover: hover) and (pointer: fine)`, and it is wrong
 * for a reason that cost real debugging time on this site: it is **false** on
 * every environment that does not declare a primary hover device, which includes
 * automation, some embedded webviews, and desktop browsers running with certain
 * accessibility or remote-desktop flags. Gating a whole animation on it means
 * the animation silently never exists for those visitors — and never exists in
 * the render harness, so it can never be verified before shipping.
 *
 * What we actually mean is "this is not a touch-first device". That is the
 * inverse test, and it holds in both directions:
 *
 *   - a phone or tablet reports `pointer: coarse` → no pin, no hover effect;
 *   - a laptop with a mouse reports `fine` → yes;
 *   - a device that reports no pointer at all is not touch-first → yes, and the
 *     effects stay harmless because they are all driven by real pointer events
 *     that simply never fire.
 */

/** True when the visitor is not primarily using touch. */
export function hasFinePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return !window.matchMedia("(pointer: coarse)").matches;
}

/**
 * Canonical media query for "wide enough to pin, and not a touch device".
 * Exported as a string so GSAP `matchMedia` and plain `matchMedia` agree.
 */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 620px) and (not (pointer: coarse))";
