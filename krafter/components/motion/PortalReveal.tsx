"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, registerGsap } from "@/lib/animations/gsap/register";
import { motionBudget } from "@/lib/motion/budget";

/**
 * PORTAL REVEAL — the clip-path language of the site, in one component.
 *
 * Any element marked `data-portal-reveal` opens from a rounded window into
 * itself as it enters the viewport, and any `data-portal-card` inside it
 * follows a beat later. The corner radius never resolves to zero: the shape
 * closes at `16px` and stays there, because the rounded aperture is the site's
 * recurring form, not an entrance effect.
 *
 * It is a sibling of ScrollReveals rather than a flag inside it so that the
 * projects page can use the richer reveal without every other page paying for
 * the extra ScrollTriggers.
 */
export function PortalReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!motionBudget().motion) return;
    registerGsap();

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-portal-reveal]");

      targets.forEach((el) => {
        // The frame the mask opens inside: the element's own surface, so the
        // reveal is the artwork appearing inside its aperture.
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 18% 14% 18% round 32px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            ease: "expo.out",
            duration: 1.25,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-portal-card]").forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>("[data-portal-line] > span");
        const meta = el.querySelectorAll<HTMLElement>("[data-portal-meta]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
        tl.from(el, { y: 26, autoAlpha: 0, duration: 0.9, ease: "expo.out" });
        if (words.length) {
          tl.from(words, { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "expo.out" }, 0.1);
        }
        if (meta.length) {
          tl.from(meta, { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.05, ease: "power2.out" }, 0.35);
        }
      });
    });

    const refresh = window.setTimeout(() => gsap.globalTimeline.invalidate(), 200);

    // FAILSAFE — same contract as ScrollReveals: a card that is on screen must
    // not stay hidden because its tween did not render. Measured on /projets/,
    // the card titles were `visibility: hidden` after a full scroll of the page.
    // An IntersectionObserver, not GSAP, guarantees the cards appear.
    const watched = Array.from(document.querySelectorAll<HTMLElement>("[data-portal-card], [data-portal-reveal]")).filter(
      (el) => getComputedStyle(el).opacity === "0" || getComputedStyle(el).visibility === "hidden",
    );
    const release = (el: HTMLElement) => {
      if (getComputedStyle(el).opacity !== "0" && getComputedStyle(el).visibility !== "hidden") return;
      // The tween that hid this card is still alive: it re-renders its start
      // state on the next tick, so clearing the inline style alone is undone
      // immediately. Kill the owner first, then clear.
      gsap.killTweensOf(el);
      el.style.removeProperty("opacity");
      el.style.removeProperty("visibility");
      el.style.removeProperty("transform");
      el.style.removeProperty("transform");
    };
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                release(entry.target as HTMLElement);
              });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0 },
          )
        : null;
    if (observer) watched.forEach((el) => observer.observe(el));
    else watched.forEach(release);

    return () => {
      window.clearTimeout(refresh);
      observer?.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
