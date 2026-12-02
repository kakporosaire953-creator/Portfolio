"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "@/lib/animations/gsap/register";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { motionBudget } from "@/lib/motion/budget";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * CINEMATIC REVEAL — a mask that opens on an image, then the image settles.
 *
 * Four variants, and the point is that they are *not* interchangeable: the
 * composition of the picture decides which one it gets.
 *
 *   curtain-v  the mask lifts from the bottom. Portraits and tall frames: the
 *              face arrives last, the way a curtain actually opens.
 *   curtain-h  the mask sweeps from the left. Wide screens and landscapes,
 *              where a vertical wipe would cut the subject in half.
 *   aperture   a rounded portail that dilates into the frame. The site's own
 *              rounded-form language, so it belongs on the landing visuals.
 *   plate      the frame stays put and only the image inside eases out of an
 *              oversized scale. Used where a mask would fight a border.
 *
 * Guarantees, which are the reason this exists at all:
 *
 *  - the image is visible from first paint and is only masked once GSAP has
 *    agreed to run, inside the context that reverts;
 *  - the box is sized by the caller (aspect-ratio or fixed dimensions), so no
 *    mask and no scale can move the layout;
 *  - reduced motion, save-data and small devices get the image, immediately,
 *    with no transition at all.
 */

export type RevealVariant = "curtain-v" | "curtain-h" | "aperture" | "plate";

const FROM: Record<RevealVariant, { clipPath: string; scale: number }> = {
  "curtain-v": { clipPath: "inset(100% 0% 0% 0% round var(--reveal-radius, 0px))", scale: 1.12 },
  "curtain-h": { clipPath: "inset(0% 100% 0% 0% round var(--reveal-radius, 0px))", scale: 1.1 },
  aperture: { clipPath: "inset(18% 12% 18% 12% round 999px)", scale: 1.08 },
  plate: { clipPath: "inset(0% 0% 0% 0% round var(--reveal-radius, 0px))", scale: 1.16 },
};

export function CinematicReveal({
  children,
  variant = "curtain-v",
  className,
  /** Extra delay in seconds, for staggering a row of visuals. */
  delay = 0,
  /** Duration override; the default is tuned per variant. */
  duration,
  /** Fires once, when the mask starts to open. */
  onReveal,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  delay?: number;
  duration?: number;
  onReveal?: () => void;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  useGsap(
    () => {
      if (reduced || !motionBudget().motion) return;
      const frame = ref.current;
      const media = frame?.querySelector<HTMLElement>("[data-reveal-media]");
      if (!frame || !media) return;

      // Same rule as ScrollReveals: an image the visitor can already see is
      // never hidden. The effect is for what is still ahead of them.
      if (frame.getBoundingClientRect().top < window.innerHeight * 0.94) return;

      const from = FROM[variant];
      const ease = variant === "plate" ? "expo.out" : "expo.inOut";
      const time = duration ?? (variant === "plate" ? 1.5 : 1.35);

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: frame, start: "top 88%", once: true },
        delay,
        onStart: onReveal,
      });

      timeline.fromTo(
        frame,
        { clipPath: from.clipPath },
        { clipPath: "inset(0% 0% 0% 0% round var(--reveal-radius, 0px))", duration: time, ease },
        0,
      );

      if (variant !== "plate") {
        timeline.fromTo(
          media,
          { scale: from.scale },
          { scale: 1, duration: time * 0.92, ease: "power2.out" },
          0,
        );
      } else {
        timeline.fromTo(
          media,
          { scale: from.scale },
          { scale: 1, duration: time, ease: "expo.out" },
          0,
        );
      }

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    },
    [reduced, variant, delay, duration],
    ref,
  );

  return (
    <span className={cn("reveal-frame", `reveal-frame--${variant}`, className)} ref={ref}>
      {children}
    </span>
  );
}
