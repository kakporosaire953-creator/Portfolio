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

    // THE RULE THAT REMOVES THE WHOLE FAILURE MODE
    //
    // A `gsap.from({ autoAlpha: 0 })` with a ScrollTrigger hides its element
    // immediately and shows it when the trigger fires. If that trigger never
    // fires — and in this build several of them did not — the element is gone
    // for good. The rule here is simpler than any recovery machinery: an element
    // that is already inside (or just below) the viewport is never hidden in the
    // first place. It is visible from first paint; only what the visitor cannot
    // see yet gets an entrance.
    const canHide = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.95;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (!canHide(el)) return;
        gsap.from(el, {
          y: 34,
          autoAlpha: 0,
          duration: 1.15,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onStart: () => el.setAttribute("data-reveal-released", "true"),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (items.length === 0) return;
        if (!canHide(group)) return;
        gsap.from(items, {
          y: 30,
          autoAlpha: 0,
          duration: 1.05,
          stagger: { each: 0.075, from: "start" },
          ease: "expo.out",
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
          onStart: () =>
            items.forEach((item) => item.setAttribute("data-reveal-released", "true")),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-lines]").forEach((el) => {
        const lines = el.querySelectorAll<HTMLElement>(".line-mask > span");
        if (lines.length === 0) return;
        if (!canHide(el)) return;
        gsap.from(lines, {
          yPercent: 112,
          duration: 1.15,
          stagger: 0.09,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((el) => {
        if (!canHide(el)) return;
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
    // Everything above hides its element first (`gsap.from` with autoAlpha) and
    // shows it when its ScrollTrigger fires. Measured in the browser on the
    // projects, skills and blog pages, several of those elements were still at
    // `opacity: 0; visibility: hidden` after a full scroll of the page — the
    // trigger existed, its zone was correct, the tween simply never rendered.
    // A visitor lost the text; nothing in the page could recover it.
    //
    // This is the guarantee that the copy is never the price of a missing
    // animation. It is driven by IntersectionObserver, not by GSAP, not by
    // scroll maths: when a reveal element that is still hidden becomes visible,
    // its inline hide is removed. An element that already animated is left
    // alone (its opacity is no longer 0).
    const HIDE_SELECTOR =
      "[data-reveal], [data-reveal-item], [data-reveal-lines], [data-reveal-image], [data-reveal-rule]";

    // `root` is the element that is about to be shown. It MUST be released
    // itself: an earlier version only walked `root.querySelectorAll(...)`, so a
    // hidden element handed to the observer was never cleared — only its
    // children were. That is why a few blocks survived every previous attempt.
    const release = (root: Element) => {
      const nodes = [
        ...(root.matches(HIDE_SELECTOR) ? [root] : []),
        ...Array.from(root.querySelectorAll<HTMLElement>(HIDE_SELECTOR)),
      ];
      nodes.forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        if (getComputedStyle(el).opacity !== "0") return;
        gsap.killTweensOf(el);
        el.style.removeProperty("opacity");
        el.style.removeProperty("visibility");
        el.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((child) => {
          child.style.removeProperty("opacity");
          child.style.removeProperty("visibility");
        });
      });
    };

    const watched = Array.from(document.querySelectorAll<HTMLElement>(HIDE_SELECTOR)).filter(
      (el) => getComputedStyle(el).opacity === "0",
    );

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                release(entry.target as HTMLElement);
              });
            },
            { rootMargin: "0px 0px -10% 0px", threshold: 0 },
          )
        : null;

    // A timed sweep on top of the observer.
    //
    // The observer is the right mechanism, but it only reports transitions: an
    // element that starts inside the viewport and stays there produces one
    // entry, and if that entry is missed (a context re-created after hydration,
    // a reveal system re-writing its start state) nothing reports it again.
    // Measured on /blog/ and /competences/, two blocks stayed at opacity 0 with
    // their tween alive. These sweeps cost one rect check per still-hidden
    // element and they are the reason the copy is safe.
    const sweep = () => {
      document.querySelectorAll<HTMLElement>(HIDE_SELECTOR).forEach((el) => {
        if (getComputedStyle(el).opacity !== "0") return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) release(el);
      });
    };
    const sweepTimers = [2200, 5000].map((delay) => window.setTimeout(sweep, delay));
    let sweepFrame = 0;
    const onScrollSweep = () => {
      if (sweepFrame) return;
      sweepFrame = window.requestAnimationFrame(() => {
        sweepFrame = 0;
        sweep();
      });
    };
    window.addEventListener("scroll", onScrollSweep, { passive: true });

    if (observer) {
      watched.forEach((el) => observer.observe(el));
    } else {
      // No IntersectionObserver: release everything on first interaction.
      const all = () => watched.forEach(release);
      all();
      window.addEventListener("scroll", all, { passive: true });
      window.addEventListener("pointerdown", all, { passive: true, once: true });
    }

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
      observer?.disconnect();
      sweepTimers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", onScrollSweep);
      if (sweepFrame) window.cancelAnimationFrame(sweepFrame);
      ctx.revert();
    };
  }, [pathname, reduced]);

  return null;
}
