"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { gsap, registerGsap } from "@/lib/animations/gsap/register";
import { isIntroPlaying } from "@/lib/utils/introState";
import { splitWords } from "@/lib/animations/gsap/splitWords";
import { whenIntroIdle } from "@/lib/utils/introState";
import { useFontsReady } from "@/lib/utils/useFontsReady";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/** Split before paint on the client, stay inert during SSR. */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type SplitHeadingProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  /** Start on mount instead of on scroll (page titles, hero headings). */
  immediate?: boolean;
};

/**
 * Word-by-word editorial reveal with real masks.
 *
 * The element is remounted on language change (`key={locale}`), so React never
 * updates a text node that the splitter has replaced. The original markup is
 * restored on unmount, which keeps the DOM clean across route changes.
 */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  id,
  delay = 0,
  stagger = 0.048,
  immediate = false,
}: SplitHeadingProps) {
  const { locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const fontsReady = useFontsReady();

  useIsoLayoutEffect(() => {
    if (!fontsReady || reduced || typeof window === "undefined") return;
    const element = ref.current;
    if (!element) return;
    registerGsap();

    const split = splitWords(element);
    if (split.words.length === 0) return;

    let cancelIntro = () => undefined as void;
    const ctx = gsap.context(() => {
      // `paused` must be the OPPOSITE of what it was.
      //
      // This used to be `paused: immediate`, so a title rendered with
      // `immediate` was paused at creation and only played from the intro
      // callback — and with the intro not running that callback fires
      // immediately... before `tween` exists. The word was left at
      // translateY(118%) forever: every case-study page shipped without its
      // h1 (SkillBridge, Campusly, Blue Inova, Apple Confidence, Portfolio
      // Synnova, Tontine Chain). An immediate title must simply play; a title
      // revealed on scroll is the one that starts paused, driven by its
      // ScrollTrigger.
      const tween = gsap.from(split.words, {
        yPercent: 118,
        duration: 1.2,
        stagger,
        delay,
        ease: "expo.out",
        paused: false,
        scrollTrigger: immediate
          ? undefined
          : { trigger: element, start: "top 90%", once: true },
      });

      // A page title must never play behind KRAFTER / ASSEMBLY. Holding it here
      // means holding it deliberately: pause, then play once the opening scene
      // is done. `tween` exists at this point, unlike in the old callback.
      if (immediate && isIntroPlaying()) {
        tween.pause(0);
        cancelIntro = whenIntroIdle(() => {
          // Same ticker-sleep trap as the hero: wake before playing, or the
          // title is released into a dead ticker and sits at 118% for good.
          gsap.ticker.wake();
          tween.play(0);
        });
      }
    }, element);

    // A heading is content, never an effect.
    //
    // The entrance is welcome to be slow — GSAP stretches its clock when frames
    // are expensive, so a 1.2s reveal can legitimately take longer on a weak
    // device. But a heading must arrive. Measured on the six case-study pages,
    // the h1 word sat at translateY(118%) with `paused: true` and never moved:
    // every project page shipped without its title.
    //
    // So: give the animation three seconds, then finish it. Not "clear the
    // transform" — finishing means the word lands where the tween intended,
    // whether it was slow, paused, or never started.
    const wordInner = () =>
      Array.from(element.querySelectorAll<HTMLElement>(".split-word__inner"));
    const isOutOfMask = (word: HTMLElement) => {
      const mask = word.parentElement;
      if (!mask) return false;
      return (
        word.getBoundingClientRect().top > mask.getBoundingClientRect().top + 2
      );
    };
    const settleTimers: number[] = [];
    const settle = () => {
      if (!element.isConnected) return;
      const words = wordInner();
      if (!words.some(isOutOfMask)) return;
      // Kill everything inside the heading, not just the word list: the tween
      // that stalls targets the inner spans, and `split.words` is not the same
      // set of nodes.
      gsap.killTweensOf([
        element,
        ...Array.from(element.querySelectorAll("*")),
      ]);
      words.forEach((word) => {
        word.style.removeProperty("transform");
        word.style.removeProperty("opacity");
      });
    };
    settleTimers.push(window.setTimeout(settle, 3000));
    settleTimers.push(window.setTimeout(settle, 7000));

    return () => {
      settleTimers.forEach((timer) => window.clearTimeout(timer));
      cancelIntro();
      ctx.revert();
      split.revert();
    };
  }, [locale, delay, immediate, reduced, stagger, fontsReady]);

  return (
    <Tag key={locale} ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
