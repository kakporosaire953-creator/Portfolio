"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

import { KrafterGeometry } from "@/components/svg/KrafterGeometry";
import { ArrowRight, ArrowUpRight } from "@/components/navigation/Glyphs";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/motion/Magnetic";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { gsap } from "@/lib/animations/gsap/register";
import { motionBudget } from "@/lib/motion/budget";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/**
 * CONTACT BAND — the closing movement.
 *
 * The last thing the page does is the first thing it did, in reverse: the
 * rounded orange volume from the portal sequence returns as a surface that
 * expands out of the bottom of the viewport while the closing question rises
 * into it. One scrubbed ScrollTrigger, no pin, no layout change.
 *
 * The shape is painted, not photographed: it is a rounded field behind the
 * type, so the contact action stays the loudest thing in the section and the
 * form was never a card to begin with.
 */
export function ContactBand() {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLElement>(null);

  useGsap(
    (scope) => {
      if (reduced || !motionBudget().motion) return;

      const volume = scope.querySelector("[data-contact-volume]");
      const lines = scope.querySelectorAll<HTMLElement>("[data-contact-line]");
      const aside = scope.querySelectorAll<HTMLElement>("[data-contact-aside]");

      // Progressive: the volume is a rise, not an entrance. It starts already
      // partially visible, so a visitor scrolling fast never sees an empty band.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          // `bottom bottom` never resolves: the footer sits below the band, so
          // the band's bottom edge only reaches the bottom of the viewport when
          // the page is already scrolled past it. The timeline then stalled near
          // its start — the title stayed translated inside its mask, so the
          // closing question was invisible on every page that shows this band.
          // Anchoring the end to the band's own height makes it reachable.
          end: "bottom 55%",
          scrub: 0.55,
        },
      });

      tl.fromTo(
        volume,
        { yPercent: 26, scale: 0.86, borderRadius: "36%" },
        // `borderRadius` cannot express the crown (it is per-corner and the CSS
        // value is a two-axis pair), so the tween must not write it at all: it
        // forced a single uniform radius and flattened the shape back into a
        // rectangle. The rise and the scale are enough.
        { yPercent: 0, scale: 1, ease: "none", duration: 1 },
        0,
      );
      // The closing question is NOT animated here.
      //
      // It used to be a masked line reveal. Measured on the live page, the span
      // sat at translateY(91px) inside a 93px mask at every scroll position —
      // progress 0, 0.5 and 1 all rendered it off-screen — so the single most
      // important sentence on the page was invisible. The headline of the last
      // section is not the place to spend a risk budget: it is present, at full
      // opacity, from first paint. The volume carries the movement instead.
      void lines;

      if (aside.length) {
        tl.fromTo(
          aside,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, stagger: 0.06, ease: "power2.out", duration: 0.3 },
          0.3,
        );
      }
    },
    [reduced],
    scopeRef,
  );

  return (
    <section className="contact-band" ref={scopeRef} aria-labelledby="contact-band-title">
      <span className="contact-band__volume" data-contact-volume aria-hidden="true" />
      <KrafterGeometry className="contact-band__geometry" tone="dark" />

      <div className="shell contact-band__inner">
        <div>
          <span className="section-index meta">{t.home.cta.kicker}</span>
          {/* `data-reveal-lines` is deliberately absent: this heading is driven
              by the band's own scrub. Marking it here as well made TWO tweens
              write to the same spans, so the last writer won and the second
              line stayed translated inside its mask — the closing question was
              half invisible. One owner per element. */}
          <h2 className="contact-band__title" id="contact-band-title">
            <span className="line-mask contact-band__line">
              <span data-contact-line>{t.home.cta.lines[0]}</span>
            </span>{" "}
            <span className="line-mask contact-band__line">
              <span data-contact-line>
                <em>{t.home.cta.lines[1]}</em>
              </span>
            </span>
          </h2>
        </div>

        <div className="contact-band__aside">
          <p className="contact-band__text" data-contact-aside>
            {t.home.cta.text}
          </p>
          <Magnetic>
            <Link href="/contact" className="btn btn--orange">
              {t.common.ctaContact}
              <ArrowRight size={14} />
            </Link>
          </Magnetic>
          <a href={`mailto:${profile.email}`} className="contact-band__mail" data-contact-aside>
            {profile.email}
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
