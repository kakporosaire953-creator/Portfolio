"use client";

import { useRef } from "react";
import type { ElementType } from "react";
import { gsap } from "@/lib/animations/gsap/register";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { motionBudget } from "@/lib/motion/budget";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * TYPOGRAPHY MORPH — a word that becomes another word.
 *
 * The technique: every word of the sequence is rendered in the same box, one
 * above the other, each inside a mask of its own height. The track then slides
 * by exactly one mask per step while a scrub-driven timeline is tied to scroll.
 * Because the words sit in the same place and the mask travels together with
 * the track, the outgoing word is eaten by the mask edge at the same rate the
 * incoming one climbs into it — that vertical hand-over is what reads as a
 * transformation rather than a swap.
 *
 * Three deliberate rules, each one learned the hard way on this site:
 *
 *  1. **The copy is never only in the animation.** The first word is real,
 *     readable text in the document, and the whole sequence is exposed to
 *     assistive tech as one sentence. A visitor who never scrolls, a crawler,
 *     a screen reader and a reduced-motion visitor all get the same meaning.
 *  2. **Nothing is hidden until we know the animation will run.** The stack
 *     layer is only made invisible after the budget and the media query both
 *     agree, inside the same GSAP context that reverts on unmount.
 *  3. **It never hijacks the page.** No pin, no wheel interception, no fixed
 *     layout: the block simply has a little extra height and the words change
 *     as it goes by, the way a title would be re-set by a compositor.
 */

export type MorphSequence = readonly string[];

type Props = {
  /** Words in order. First one is what readers and crawlers see. */
  sequence: MorphSequence;
  className?: string;
  /** Semantic element for the heading itself. */
  as?: ElementType;
  /** Scroll distance per word, in viewport fractions. */
  step?: number;
  /** Words shown at once. Two reads as a replace, three as a dissolve. */
  visible?: 2 | 3;
  /** Tailwind-agnostic hook for the caller's own sizing rules. */
  id?: string;
  /** Accessible name for the group; defaults to the sequence joined. */
  label?: string;
};

export function TypographyMorph({
  sequence,
  className,
  as: Tag = "h2",
  step = 0.62,
  visible = 2,
  id,
  label,
}: Props) {
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const words = sequence.filter((word) => word.trim().length > 0);

  useGsap(
    () => {
      if (reduced || !motionBudget().motion) return;
      const scope = scopeRef.current;
      const stage = stageRef.current;
      if (!scope || !stage || words.length < 2) return;

      // Touch and small screens: the effect still works, it just asks for less
      // scrolling per word. Pinning is never involved, so this is cheap.
      const compact = window.matchMedia("(max-width: 767px)").matches;
      const distance = (compact ? step * 0.78 : step) * 100;

      const masks = Array.from(scope.querySelectorAll<HTMLElement>("[data-morph-mask]"));
      const last = words.length - 1;
      const shift = (100 / words.length) * last;

      // WHY ABSOLUTE SCROLL POSITIONS AND NOT `start: "top 78%"`.
      //
      // A page-head morph lives at the very top of the document. With an
      // element-relative start, the element is already *above* its own start
      // line when the page loads, so the timeline opens at ~78% progress: the
      // visitor's first sight of it is a half-clipped second word. Measured on
      // /a-propos: `yPercent` was −50px at scroll 0, and it then moved backwards
      // as the page scrolled down.
      //
      // Computing the start as an absolute scroll offset with `Math.max(0, …)`
      // makes the sequence begin at 0 for a block in the first screen and at the
      // natural place for a block further down. Both cases are monotonic.
      const startY = () =>
        Math.max(0, scope.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.78);

      // THE ACTIVE WORD IS THE ONLY ONE AT FULL INK.
      //
      // The first version gave every mask its own fade tween. It looked right
      // for two words and wrong for three: each tween ended at 0.18 and none of
      // them ever came back, so the last word arrived dim and the whole block
      // faded out as it scrolled. What is actually wanted is a *position*, not a
      // series of fades: the word the track has travelled to is the active one.
      //
      // So the opacity is derived from progress instead of tweened. One write per
      // mask per scroll frame, three elements, no trigger per word.
      const paint = (progress: number) => {
        const position = progress * last;
        masks.forEach((mask, index) => {
          const distance = Math.min(1, Math.abs(index - position));
          mask.style.opacity = String(1 - distance * 0.82);
        });
      };
      paint(0);

      const tween = gsap.to(stage, {
        // Percentages of the track's own height: one mask per word, measured by
        // the browser, so a longer word never desynchronises the sequence.
        yPercent: -shift,
        ease: "none",
        scrollTrigger: {
          start: startY,
          end: () => startY() + window.innerHeight * (distance / 100) * last,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => paint(self.progress),
          onRefresh: (self) => paint(self.progress),
        },
      });

      // The hairline fills with the same scrub as the track, so it is a real
      // readout of where the visitor is in the sequence, not a decoration.
      const rule = scope.querySelector<HTMLElement>("[data-morph-rule]");
      const fill = rule
        ? gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              transformOrigin: "left center",
              scrollTrigger: {
                start: startY,
                end: () => startY() + window.innerHeight * (distance / 100) * last,
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          )
        : null;

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        fill?.scrollTrigger?.kill();
        fill?.kill();
      };
    },
    [reduced, words.join("|")],
    scopeRef,
  );

  if (words.length < 2) {
    return (
      <Tag className={className} id={id}>
        {words[0] ?? ""}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn("morph", className)}
      id={id}
      ref={scopeRef as unknown as React.Ref<HTMLElement>}
    >
      {/* The readable layer. It carries the full meaning in one sentence for
          assistive tech and crawlers, and it is the only thing on screen when
          motion is refused. */}
      <span className="sr-only">{label ?? words.join(" → ")}</span>

      {/* The animated stack. aria-hidden so a screen reader never hears the
          same idea five times; the sentence above is the whole story. */}
      <span className="morph__stack" aria-hidden="true" data-morph-stack>
        <span className="morph__stage" ref={stageRef}>
          {words.map((word, index) => (
            <span
              className="morph__mask"
              key={`${word}-${index}`}
              data-morph-mask
              style={{ opacity: index === 0 ? 1 : 0.18 }}
            >
              <span className="morph__word">{word}</span>
            </span>
          ))}
        </span>
      </span>

      {/* Progress: a hairline that fills as the sequence advances. It is the
          only signal that the block is scroll-driven rather than broken. */}
      <span className="morph__rule" aria-hidden="true">
        <span className="morph__rule-fill" data-morph-rule />
      </span>
    </Tag>
  );
}
