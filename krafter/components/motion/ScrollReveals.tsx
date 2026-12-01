"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/animations/gsap/register";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/**
 * Single place where scroll-driven editorial reveals are created.
 * Content stays visible without JS and with reduced motion. GSAP only writes
 * "from" states when it actually runs, inside one context that is reverted on
 * route change, language change and unmount.
 *
 * Hooks (attributes):
 *  - data-reveal              → rise + fade, expo ease
 *  - data-reveal-stagger      → container; children marked data-reveal-item
 *  - data-reveal-lines        → container; animates `.line-mask > span` masks
 *  - data-reveal-image        → clip-path curtain
 *  - data-reveal-rule         → horizontal scale from the left
 *  - data-parallax="0.12"     → subtle vertical parallax, scrubbed
 *  - data-scrub-fade          → fades out slightly as it leaves the viewport
 */
export function ScrollReveals() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 34,
          autoAlpha: 0,
          duration: 1.15,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (items.length === 0) return;
        gsap.from(items, {
          y: 30,
          autoAlpha: 0,
          duration: 1.05,
          stagger: { each: 0.075, from: "start" },
          ease: "expo.out",
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-lines]").forEach((el) => {
        const lines = el.querySelectorAll<HTMLElement>(".line-mask > span");
        if (lines.length === 0) return;
        gsap.from(lines, {
          yPercent: 112,
          duration: 1.15,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-rule]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax ?? 0.1);
        gsap.fromTo(
          el,
          { yPercent: -amount * 40 },
          {
            yPercent: amount * 40,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub-fade]").forEach((el) => {
        gsap.to(el, {
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 20%",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    });

    // FAILSAFE — content must never depend on an animation to exist.
    //
    // Every reveal here hides its element first (`gsap.from` with autoAlpha) and
    // shows it when its ScrollTrigger fires. Measured on the live page, the
    // competency families sat at `opacity: 0; visibility: hidden` at every
    // scroll position: the trigger existed and its zone was correct, but the
    // tween never rendered. Nothing in the page could recover from that, so half
    // a section was simply blank.
    //
    // This releases anything still hidden once it is within the viewport, and
    // again on every scroll. It is cheap (a rect check per hidden element, only
    // while hidden elements exist) and it cannot fight the entrance: an element
    // that is already animating is no longer at its hidden start state.
    const release = () => {
      const hidden = document.querySelectorAll<HTMLElement>(
        "[data-reveal][style], [data-reveal-item][style], [data-reveal-stagger][style]",
      );
      if (!hidden.length) return;
      const vh = window.innerHeight;
      hidden.forEach((el) => {
        if (el.getAttribute("data-reveal-released") === "true") return;
        const rect = el.getBoundingClientRect();
        const seen = rect.top < vh - 40 && rect.bottom > -40;
        if (!seen) return;
        if (getComputedStyle(el).opacity !== "0") return;
        el.setAttribute("data-reveal-released", "true");
        gsap.set(el, { clearProps: "all" });
        gsap.set(el.querySelectorAll<HTMLElement>("[data-reveal-item]"), { clearProps: "all" });
      });
    };
    release();
    window.addEventListener("scroll", release, { passive: true });

    // GSAP has written the initial states: masked copy can be revealed.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => document.documentElement.classList.remove("js-mask-pending"));
    });

    const onLoad = () => ScrollTrigger.refresh();
    const refreshTimer = window.setTimeout(onLoad, 420);
    window.addEventListener("load", onLoad);

    // Copy length changes with the language: re-measure once React has painted.
    const onLocale = () => window.setTimeout(() => ScrollTrigger.refresh(), 140);
    window.addEventListener("krafter:locale-change", onLocale);

    // Web fonts change line heights; the intro scroll-lock changes the viewport.
    const onIntroDone = () => {
      document.documentElement.classList.remove("js-mask-pending");
      ScrollTrigger.refresh();
    };
    window.addEventListener("krafter:intro-done", onIntroDone);

    let fontsTimer: number | undefined;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        fontsTimer = window.setTimeout(() => ScrollTrigger.refresh(), 60);
      });
    }

    return () => {
      window.clearTimeout(refreshTimer);
      if (fontsTimer) window.clearTimeout(fontsTimer);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("krafter:locale-change", onLocale);
      window.removeEventListener("krafter:intro-done", onIntroDone);
      window.removeEventListener("scroll", release);
      ctx.revert();
    };
  }, [pathname, reduced]);

  return null;
}
