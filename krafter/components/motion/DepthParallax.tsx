"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "@/lib/animations/gsap/register";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { motionBudget } from "@/lib/motion/budget";
import { hasFinePointer } from "@/lib/motion/pointer";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * DEPTH PARALLAX — a composition of planes that move at different speeds.
 *
 * A `DepthParallax` is a stack. Each `<DepthLayer depth={n}>` inside it moves by
 * `n` times the base travel: negative goes against the scroll (reads as far
 * away), positive goes with it (reads as near). One ScrollTrigger per stack
 * drives every layer, so adding a plane costs a tween and not a trigger.
 *
 * Why one trigger and not one per layer: the earlier version of this idea on
 * the site — `data-parallax` — created a ScrollTrigger per element and read its
 * amount once at setup, which meant a route change re-measured nothing and a
 * layer added later simply never moved. Here the amount is read from the
 * attribute on every refresh, so the same stack can be recomposed.
 *
 * Restraint is the design rule, not an apology: travel is capped in CSS pixels
 * (`travel`), so a 0.4 depth on a huge screen cannot move a headline off its
 * baseline. Typography is never a moving layer unless the caller asks for it —
 * a paragraph that slides while you read it is a bug with an easter egg.
 */

export function DepthParallax({
  children,
  className,
  /** Base travel in pixels for a depth of 1. Small on purpose. */
  travel = 26,
  /** Pointer influence, in pixels, for fine pointers only. 0 disables it. */
  pointer = 0,
}: {
  children: ReactNode;
  className?: string;
  travel?: number;
  pointer?: number;
}) {
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      if (reduced || !motionBudget().motion) return;
      const scope = scopeRef.current;
      if (!scope) return;

      const layers = Array.from(scope.querySelectorAll<HTMLElement>("[data-depth]"));
      if (layers.length === 0) return;

      const timelines = layers.map((layer) => {
        const depth = Number(layer.dataset.depth ?? 0);
        if (!depth) return null;
        const distance = depth * travel;
        // A layer deeper in the composition also scales a touch as it crosses
        // the frame; that is what turns two speeds into two planes.
        const scale = 1 + depth * 0.012;
        return gsap.fromTo(
          layer,
          { y: distance },
          {
            y: -distance,
            scale: scale,
            ease: "none",
            scrollTrigger: {
              trigger: scope,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Pointer parallax: only on a fine pointer, only when the budget allows,
      // and only a few pixels. It is disabled the moment the pointer leaves,
      // and it never touches anything focusable (this block is decorative).
      let cleanup: (() => void) | undefined;
      const canPoint = pointer > 0 && motionBudget().pointer;
      if (canPoint && hasFinePointer()) {
        const targets = layers.filter((layer) => Number(layer.dataset.depth ?? 0) !== 0);
        const setters = targets.map((layer) => ({
          layer,
          depth: Number(layer.dataset.depth ?? 0),
          x: gsap.quickTo(layer, "x", { duration: 0.7, ease: "power3.out" }),
          y: gsap.quickTo(layer, "yPercent", { duration: 0.7, ease: "power3.out" }),
        }));
        const onMove = (event: PointerEvent) => {
          const rect = scope.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          setters.forEach((setter) => {
            setter.x(nx * pointer * setter.depth * 2);
            setter.y(ny * pointer * setter.depth * 0.6);
          });
        };
        const onLeave = () => {
          setters.forEach((setter) => {
            setter.x(0);
            setter.y(0);
          });
        };
        scope.addEventListener("pointermove", onMove, { passive: true });
        scope.addEventListener("pointerleave", onLeave, { passive: true });
        cleanup = () => {
          scope.removeEventListener("pointermove", onMove);
          scope.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        cleanup?.();
        timelines.forEach((timeline) => {
          timeline?.scrollTrigger?.kill();
          timeline?.kill();
        });
        gsap.set(layers, { clearProps: "x,yPercent,scale" });
      };
    },
    [reduced, travel, pointer],
    scopeRef,
  );

  return (
    <div className={cn("depth", className)} ref={scopeRef}>
      {children}
    </div>
  );
}

/**
 * One plane of a `DepthParallax`.
 *
 * `depth` is a multiplier of the parent's base travel: −0.6 for a background
 * texture, 0 for the plane that should not move at all (the main subject), and
 * 0.4 or so for a foreground accent.
 */
export function DepthLayer({
  depth,
  children,
  className,
}: {
  depth: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("depth__layer", className)} data-depth={depth}>
      {children}
    </div>
  );
}
