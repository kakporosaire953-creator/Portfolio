"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap/register";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { motionBudget } from "@/lib/motion/budget";
import { PIN_QUERY } from "@/lib/motion/pointer";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ArrowRight } from "@/components/navigation/Glyphs";
import type { Project } from "@/data/projects";

/**
 * HORIZONTAL PROJECT GALLERY — the vertical scroll that becomes a lateral one.
 *
 * One pinned stage, one track, and a transform driven by scroll progress. The
 * pin distance is **measured**, never declared: `end` is computed from the real
 * width of the track minus the real width of the viewport, so adding or removing
 * a project changes the length of the chapter by itself. The value is
 * recalculated on every `refresh` (fonts, images, orientation change, a filter
 * that changes the number of cards).
 *
 * The composition is deliberately editorial rather than a run of identical
 * cards: each chapter is a plate, a number, a title, a short read and a link,
 * with its own cover. Nothing is hidden behind the animation — the same list is
 * a plain vertical stack of links on a phone, with reduced motion, and on any
 * device where pinning would fight the visitor's scroll.
 *
 * What it refuses to do:
 *  - no wheel interception: the page scrolls normally, and the horizontal
 *    travel is a function of that scroll. Nothing is captured, nothing is
 *    smoothed, the browser's own momentum still works;
 *  - no horizontal overflow: the track is the only thing wider than the
 *    viewport, and it lives inside a `overflow: hidden` stage;
 *  - no invisible links: a chapter that has not scrolled into view is still a
 *    real link in the DOM, reachable by Tab, which scrolls it into place.
 */

type Props = {
  projects: Project[];
  /** Labels, already translated by the caller. */
  labels: {
    intro: string;
    progress: string;
    hint: string;
    stackLabel: string;
    caseLabel: string;
    cursorLabel: string;
  };
  locale: "fr" | "en";
  tagline: (project: Project) => string;
};

export function HorizontalProjectGallery({ projects, labels, locale, tagline }: Props) {
  const reduced = useReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [chapter, setChapter] = useState(1);

  useGsap(
    () => {
      if (reduced || !motionBudget().motion) return;
      const scope = scopeRef.current;
      const stage = stageRef.current;
      const track = trackRef.current;
      const bar = progressRef.current;
      if (!scope || !stage || !track || !bar) return;

      const mm = gsap.matchMedia();

      // Pinning needs room and a fine pointer. Below that the page keeps its
      // vertical stack: forcing a pinned lateral scroll on a phone is the
      // classic way to make a portfolio unusable in one hand.
      mm.add(PIN_QUERY, () => {
        let trigger: ScrollTrigger | null = null;
        let cardTweens: gsap.core.Tween[] = [];
        let disposed = false;

        const build = () => {
          if (disposed) return;
          trigger?.kill();
          cardTweens.forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
          cardTweens = [];
          // Horizontal CSS is an enhancement, never the fallback. Without a
          // running pin (reduced motion, touch, failed JS), every link stacks.
          scope.dataset.hgalActive = "true";
          const distance = Math.max(0, track.scrollWidth - window.innerWidth);
          if (distance < 40) {
            delete scope.dataset.hgalActive;
            return;
          }

          trigger = ScrollTrigger.create({
            trigger: scope,
            start: "top top",
            end: () => `+=${distance + window.innerHeight * 0.35}`,
            pin: stage,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const x = -distance * self.progress;
              gsap.set(track, { x });
              gsap.set(bar, { scaleX: self.progress, transformOrigin: "left center" });
              // Chapter readout: which plate is centred right now. Derived from
              // the same transform, so it cannot drift from what is on screen.
              const next = Math.min(
                projects.length,
                Math.max(1, Math.round(self.progress * (projects.length - 1)) + 1),
              );
              setChapter((current) => (current === next ? current : next));
            },
          });

          // Cards further along the track start slightly larger and settle as
          // they arrive: depth without a per-card trigger.
          gsap.utils.toArray<HTMLElement>("[data-chapter]", track).forEach((card, index) => {
            cardTweens.push(gsap.fromTo(
              card,
              { scale: index === 0 ? 1 : 0.965 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: scope,
                  start: "top top",
                  end: () => `+=${distance + window.innerHeight * 0.35}`,
                  scrub: 0.8,
                  invalidateOnRefresh: true,
                },
              },
            ));
          });
        };

        build();
        // Fonts and images change the measured width. Rather than guessing when
        // they have landed, listen once for both and rebuild.
        const refresh = () => build();
        document.fonts?.ready.then(refresh).catch(() => undefined);
        const timer = window.setTimeout(refresh, 600);

        return () => {
          disposed = true;
          window.clearTimeout(timer);
          trigger?.kill();
          cardTweens.forEach((tween) => {
            tween.scrollTrigger?.kill();
            tween.kill();
          });
          cardTweens = [];
          gsap.set(track, { clearProps: "transform" });
          delete scope.dataset.hgalActive;
          trigger = null;
        };
      });

      return () => mm.revert();
    },
    [reduced, projects.length],
    scopeRef,
  );

  // A keyboard visitor tabbing to a chapter that is off to the right should see
  // it arrive. The browser scrolls the page; the pin translates the track, so
  // we ask ScrollTrigger to bring that chapter's progress into view instead.
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      const card = target?.closest("[data-chapter]");
      if (!card || !scope.contains(card)) return;
      const index = Number((card as HTMLElement).dataset.chapterIndex ?? 0);
      const total = projects.length;
      const trigger = ScrollTrigger.getAll().find((entry) => entry.trigger === scope);
      if (!trigger || total < 2) return;
      const ratio = index / (total - 1);
      const y = trigger.start + (trigger.end - trigger.start) * ratio;
      if (Math.abs(window.scrollY - y) > 24) window.scrollTo({ top: y, behavior: "smooth" });
    };
    scope.addEventListener("focusin", onFocusIn);
    return () => scope.removeEventListener("focusin", onFocusIn);
  }, [projects.length]);

  return (
    <div className="hgal" ref={scopeRef}>
      <div className="hgal__stage" ref={stageRef}>
        <div className="hgal__head shell">
          <p className="hgal__hint meta">
            <span className="hgal__hint-key" aria-hidden="true">
              →
            </span>
            {labels.hint}
          </p>
          <p className="hgal__count meta" aria-live="polite">
            {labels.progress} {String(chapter).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </div>

        <ul
          className="hgal__track"
          ref={trackRef}
          aria-label={labels.intro}
          // Named so the whole run is announced as one group rather than as a
          // burst of unrelated headings.
          role="list"
        >
          {projects.map((project, index) => (
            <li
              className="hgal__chapter"
              key={project.slug}
              data-chapter
              data-chapter-index={index}
            >
              <article className="hgal__card">
                <span className="hgal__index meta">{project.index}</span>

                <div className="hgal__cover">
                  <ProjectCover project={project} priority={index < 2} />
                </div>

                <div className="hgal__body">
                  <h2 className="hgal__title">{project.title}</h2>
                  <p className="hgal__tagline">{tagline(project)}</p>

                  {project.stack.length > 0 ? (
                    <p className="hgal__stack">
                      <span className="sr-only">{labels.stackLabel}</span>
                      {project.stack.slice(0, 4).map((tech) => (
                        <span className="hgal__tech" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </p>
                  ) : null}

                  {project.caseStudy ? (
                    <Link
                      href={`/projets/${project.slug}`}
                      className="hgal__link arrow-link"
                      aria-label={`${project.title} — ${labels.caseLabel}`}
                    >
                      {labels.caseLabel}
                      <ArrowRight size={13} />
                    </Link>
                  ) : (
                    <span className="hgal__soon meta">
                      {locale === "fr" ? "Documentation à venir" : "Documentation pending"}
                    </span>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="hgal__progress" aria-hidden="true">
          <span className="hgal__progress-bar" ref={progressRef} />
        </div>
      </div>
    </div>
  );
}
