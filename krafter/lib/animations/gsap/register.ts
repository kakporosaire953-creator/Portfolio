"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

let registered = false;

/** Registers GSAP plugins exactly once, in the browser only. */
export function registerGsap(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;

  // GSAP sleeps its ticker once nothing is animating (`autoSleep`, 120 frames).
  // Waking it is the job of whoever resumes an animation, but a *scroll* can
  // resume a scrubbed timeline without any plugin having registered a listener:
  // the ticker stays asleep, every scrubbed timeline keeps its last rendered
  // state, and every `gsap.from` reveal that had not fired yet stays at its
  // hidden start value. On the live site that meant whole sections never
  // appeared. One passive listener, no polling: `wake()` is a no-op when the
  // ticker is already running, so the common case costs a boolean check.
  const revive = () => gsap.ticker.wake();
  window.addEventListener("scroll", revive, { passive: true });
  window.addEventListener("pointerdown", revive, { passive: true });
  window.addEventListener("keydown", revive, { passive: true });
  document.addEventListener("visibilitychange", revive);
}

export { gsap, ScrollTrigger, Flip };
