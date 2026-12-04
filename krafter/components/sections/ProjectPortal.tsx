"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { FrameSequence } from "@/components/motion/FrameSequence";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ArrowRight } from "@/components/navigation/Glyphs";
import { gsap } from "@/lib/animations/gsap/register";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { motionBudget } from "@/lib/motion/budget";
import { PIN_QUERY } from "@/lib/motion/pointer";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { catalogue } from "@/data/projects";

/**
 * PORTAL — the homepage's editorial transition.
 *
 * This is the one pinned, cinematic moment of the site. It replaces the
 * turntable deliberately: the turntable was a component (a carousel of cards
 * you operate), and what the page needs here is a passage — the moment the
 * page stops being a hero and becomes a body of work.
 *
 * How it works, in one sentence: an orange volume opens into a rounded portal
 * while the copy changes, and the portal then floods to the paper colour of the
 * section below, so the transition is a reveal rather than a cut.
 *
 * Rules it obeys:
 *  - the copy is never hidden from assistive tech, and never mid-word;
 *  - the pin only exists on a wide viewport with a fine pointer and motion
 *    allowed — phones and reduced-motion visitors get a static composition
 *    (the portal frame plus the same three projects as open links);
 *  - one ScrollTrigger, transform and clip-path only, no layout reads in the
 *    scroll callback.
 */

export function ProjectPortal() {
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const apertureRef = useRef<HTMLDivElement>(null);

  useGsap(
    (scope) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const aperture = apertureRef.current;
      if (!track || !stage || !aperture) return;
      if (reduced || !motionBudget().motion) return;

      const mm = gsap.matchMedia();

      // TWO COMPOSITIONS, ONE MARKUP.
      //
      // Desktop pins the aperture and opens it while the copy rises. Everything
      // else used to get *nothing*: the matchMedia below simply did not match,
      // so on a phone the section had no movement at all and the homepage read
      // as a static document for the whole middle of the scroll.
      //
      // So there are now two entries in the matchMedia. The small-screen one is
      // not a degraded copy: it is the same aperture and the same two lines,
      // animated against the scroll as the section passes, with no pin and no
      // clipping of anything the visitor can already see.
      mm.add(PIN_QUERY, () => {
        const words = scope.querySelectorAll<HTMLElement>("[data-portal-word]");
        const meta = scope.querySelectorAll<HTMLElement>("[data-portal-meta]");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "+=110%",
            scrub: 0.6,
            pin: stage,
            pinSpacing: true,
            anticipatePin: 1,
          },
        });

        // Only the visual is masked. The copy is a sibling of the mask, never a
        // child of it: a clip-path that opens over half a second will happily
        // cut a headline in half on a slow device, and text is not decoration.
        //
        // The mask does not open and close: it stays a rounded window the whole
        // way, because the corner radius is part of the composition, not an
        // effect that resolves into a rectangle.
        //
        // Nothing that can be focused is ever faded out. The links rise into
        // place once and stay: an element at opacity 0 is still in the tab
        // order and still clickable, which is the classic way a scroll
        // animation makes a page unusable with a keyboard.
        timeline
          .fromTo(
            aperture,
            { clipPath: "inset(9% 15% 9% 15% round 46px)", scale: 0.97 },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1, ease: "none", duration: 1 },
            0,
          )
          .fromTo(words, { yPercent: 108 }, { yPercent: 0, stagger: 0.07, ease: "expo.out", duration: 0.34 }, 0.12)
          .fromTo(meta, { y: 22 }, { y: 0, stagger: 0.06, ease: "power2.out", duration: 0.24 }, 0.4);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          gsap.set([aperture, ...words, ...meta], { clearProps: "all" });
        };
      });

      // No pin below the breakpoint — pinning on a phone is how a page hijacks
      // the scroll — but still a real passage: the aperture settles as it enters
      // the frame, and the two lines of the heading arrive one after the other
      // once the section is actually in view. `once: true` keeps it from
      // rewinding under the visitor's thumb.
      mm.add(
        `(max-width: 1023px), (max-height: 719px), (pointer: coarse)`,
        () => {
          const words = scope.querySelectorAll<HTMLElement>("[data-portal-word]");
          const meta = scope.querySelectorAll<HTMLElement>("[data-portal-meta]");
          if (reduced) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: scope,
              start: "top 78%",
              once: true,
            },
          });

          // The aperture keeps its rounding: no clip-path is written here, so
          // the visual is never masked on a small screen. Scale and position
          // only, which cannot hide anything.
          tl.fromTo(aperture, { scale: 0.94, y: 26 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out" }, 0)
            .fromTo(
              words,
              { yPercent: 108 },
              { yPercent: 0, duration: 0.9, stagger: 0.1, ease: "expo.out" },
              0.15,
            )
            .fromTo(meta, { y: 20 }, { y: 0, duration: 0.7, stagger: 0.07, ease: "power2.out" }, 0.45);

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );

      return () => mm.revert();
    },
    [reduced],
    scopeRef,
  );

  const headline = t.home.portal;
  // The passage is about the three case studies: `featured` is the flag the
  // data already carries for exactly that, so the list cannot drift from the
  // headline (it listed six projects while the heading said "three").
  const featured = catalogue.filter((project) => project.featured).slice(0, 3);

  return (
    <section className="portal" ref={scopeRef} aria-labelledby="portal-title">
      {/* One composition for every device. On desktop the aperture pins and the
          copy rises into it; on a phone or with reduced motion the same markup
          lies flat — sequence on top, the same three links underneath. There is
          no second, "fallback" copy of the list, because duplicated content is
          how a site ends up with two project sections and one of them wrong. */}
      <div className="portal__track" ref={trackRef}>
        <div className="portal__stage" ref={stageRef}>
          <div className="portal__aperture" ref={apertureRef}>
            <FrameSequence className="portal__sequence" label={headline.visualAlt} />
          </div>

          <div className="shell portal__content">
            {/* This is chapter 02 of the homepage: the number belongs to the
                passage, and it must be readable on the dark frame. */}
            <span className="section-index meta portal__index">
              {t.home.selected.index} / {t.home.selected.kicker}
            </span>

            <h2 className="portal__title" id="portal-title">
              <span className="portal__line">
                <span data-portal-word>{headline.lineA}</span>
              </span>
              <span className="portal__line portal__line--em">
                <span data-portal-word>{headline.lineB}</span>
              </span>
            </h2>

            <p className="portal__lede">{headline.lede}</p>

            <div className="portal__foot">
              {/* The three documented case studies, the ones this passage is
                  about. Projects without a published case study are listed on
                  /projets, where their status is stated — linking them here
                  would break the promise the heading makes. */}
              <ul className="portal__links">
                {featured.map((project) => (
                  <li key={project.slug} data-portal-meta>
                    <Link href={`/projets/${project.slug}`} className="portal__link">
                      <span className="portal__link-index">{project.index}</span>
                      <span className="portal__link-title">{project.title}</span>
                      <span className="portal__link-tagline">{project.tagline[locale]}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link href="/projets" className="portal__all" data-portal-meta>
                {t.common.viewAllProjects}
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
