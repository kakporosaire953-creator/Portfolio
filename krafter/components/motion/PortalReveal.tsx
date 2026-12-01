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
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
