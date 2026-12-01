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
      const lines = scope.querySelectorAll<HTMLElement>("[data-contact-line] > span");
      const aside = scope.querySelectorAll<HTMLElement>("[data-contact-aside]");

      // Progressive: the volume is a rise, not an entrance. It starts already
      // partially visible, so a visitor scrolling fast never sees an empty band.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          end: "bottom bottom",
          scrub: 0.55,
        },
      });

      tl.fromTo(
        volume,
        { yPercent: 26, scale: 0.86, borderRadius: "36%" },
        { yPercent: 0, scale: 1, borderRadius: "12%", ease: "none", duration: 1 },
        0,
      ).fromTo(
        lines,
        { yPercent: 106 },
        { yPercent: 0, stagger: 0.06, ease: "expo.out", duration: 0.42 },
        0.08,
      );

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
          <h2 className="contact-band__title" id="contact-band-title">
            <span className="line-mask contact-band__line" data-contact-line>
              <span>{t.home.cta.lines[0]}</span>
            </span>{" "}
            <span className="line-mask contact-band__line" data-contact-line>
              <span>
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
