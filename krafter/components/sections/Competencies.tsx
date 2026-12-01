"use client";

import Link from "next/link";
import { useRef } from "react";
import type { CSSProperties } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { ArrowUpRight } from "@/components/navigation/Glyphs";
import { techByGroup, type Tech, type TechGroupId } from "@/data/techStack";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { gsap } from "@/lib/animations/gsap/register";
import { motionBudget } from "@/lib/motion/budget";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/**
 * COMPETENCIES — the homepage's competencies chapter.
 *
 * One spatial composition: three orbits of real brand marks around a core, and
 * below it the four families as open numbered rows. There is no card, no panel,
 * no border box anywhere in the section — only marks, type and two hairlines.
 *
 * The movement has two speeds and both have a reason:
 *  - a very slow orbit (CSS, 90–150s per revolution, alternate) that makes the
 *    composition feel alive without ever drawing the eye;
 *  - a hover that lifts one mark out of the drift, names it, and shows its
 *    brand colour. Nothing moves because the pointer crossed the section.
 *
 * Data is not invented: `data/techStack.ts` is generated from official
 * simple-icons artwork and is a subset of `skillGroups` in data/services.ts.
 * REST APIs has no official mark, so it is listed as a word, not drawn.
 */

type Placement = {
  tech: Tech;
  /** Percentage coordinates inside the stage. */
  x: number;
  y: number;
  size: number;
  /** Seconds; negative values desynchronise the float. */
  delay: number;
};

/** A ring of the given group's marks, evenly spaced, deterministic. */
function ring(group: TechGroupId, radius: number, startDeg: number, sizes: number[]): Placement[] {
  const items = techByGroup(group);
  const step = 360 / Math.max(items.length, 1);
  return items.map((tech, index) => {
    const angle = ((startDeg + index * step) * Math.PI) / 180;
    const round = (value: number) => Math.round(value * 100) / 100;
    return {
      tech,
      x: round(50 + Math.cos(angle) * radius),
      y: round(50 + Math.sin(angle) * radius),
      size: sizes[index % sizes.length],
      delay: -(index * 1.37),
    };
  });
}

const OUTER = ring("creative", 40, -96, [50, 42, 46, 38, 44]);
const MIDDLE = ring("frontend", 26.5, -70, [38, 44, 34, 40, 46, 36, 42]);
const CORE = ring("data", 14, -120, [30, 34]).concat(ring("tools", 14, 40, [30, 28, 32]));

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * One size for every mark in the families list. Per-family sizes looked
 * deliberate in the data and chaotic on the page: 36px icons next to 30px ones
 * in the same row read as a rendering bug, not as hierarchy. The rows are
 * already differentiated by their number, name and note.
 */
const LIST_MARK_SIZE = 34;

function TechMark({ tech, size, showName = true }: { tech: Tech; size: number; showName?: boolean }) {
  if (!tech.path) {
    // No official mark exists. Drawing one would be inventing a logo.
    return (
      <span className="competencies-mark competencies-mark--text" style={{ "--mark-size": `${size}px` } as CSSProperties}>
        <span className="competencies-mark__word">{tech.name}</span>
      </span>
    );
  }

  return (
    <span
      className="competencies-mark"
      style={{ "--mark-size": `${size}px`, "--brand": tech.hex ?? undefined } as CSSProperties}
    >
      <svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false">
        <path d={tech.path} fill="currentColor" />
      </svg>
      {showName ? <span className="competencies-mark__name">{tech.name}</span> : null}
    </span>
  );
}

/**
 * The core: the K, as a typographic monogram built from the same Manrope the
 * site is set in. It is not a new logo — it is the first letter of the wordmark,
 * at the centre of its own constellation.
 */
function KrafterCore() {
  return (
    <span className="competencies__core" aria-hidden="true">
      <span className="competencies__core-halo" />
      <span className="competencies__core-letter">K</span>
      <span className="competencies__core-ring" />
    </span>
  );
}

export function Competencies() {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGsap(
    (scope) => {
      if (reduced || !motionBudget().motion) return;
      const nodes = gsap.utils.toArray<HTMLElement>("[data-competency-node]", scope);
      const orbits = gsap.utils.toArray<HTMLElement>("[data-competency-orbit]", scope);

      // Entrance: the constellation assembles from the core outwards. One
      // ScrollTrigger, once, transform and opacity only.
      const trigger = { trigger: stageRef.current, start: "top 86%", once: true };
      // clearProps matters: each node is centred by a percentage translate in
      // CSS, and an inline pixel matrix left by GSAP would stop following the
      // ring on resize.
      gsap.from(orbits, {
        scale: 0.94,
        autoAlpha: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: trigger,
      });
      gsap.from(nodes, {
        scale: 0.86,
        autoAlpha: 0,
        duration: 0.8,
        ease: "expo.out",
        stagger: { each: 0.03, from: "center" },
        clearProps: "transform,opacity,visibility",
        scrollTrigger: trigger,
      });
    },
    [reduced],
    sectionRef,
  );

  return (
    <section className="competencies" ref={sectionRef} aria-labelledby="competencies-title">
      <div className="shell">
        <div className="competencies__top">
          <div className="competencies__head">
            <span className="section-index meta">
              {t.home.competencies.index} / {t.home.competencies.kicker}
            </span>
            <h2 className="competencies__title" id="competencies-title">
              {t.home.competencies.titleLead}{" "}
              <em className="competencies__title-em">{t.home.competencies.titleEm}</em>
            </h2>
            <p className="lede competencies__lede" data-reveal>
              {t.home.competencies.intro}
            </p>
          </div>

          {/* The constellation is decorative structure around real marks: the
              open families below carry the meaning, so this stage is hidden
              from assistive technology and nothing is lost without it. */}
          <div className="competencies__stage" ref={stageRef} aria-hidden="true">
            <span className="competencies__orbit-line competencies__orbit-line--outer" />
            <span className="competencies__orbit-line competencies__orbit-line--middle" />
            <span className="competencies__orbit-line competencies__orbit-line--inner" />

            <KrafterCore />

            <div className="competencies__orbit competencies__orbit--outer" data-competency-orbit>
              {OUTER.map(({ tech, x, y, size, delay }) => (
                <span
                  className="competencies__node"
                  data-competency-node
                  key={tech.key}
                  style={{ "--x": `${x}%`, "--y": `${y}%`, "--float-delay": `${delay}s` } as CSSProperties}
                >
                  <span className="competencies__mark-holder">
                    <TechMark tech={tech} size={size} />
                  </span>
                </span>
              ))}
            </div>

            <div className="competencies__orbit competencies__orbit--middle" data-competency-orbit>
              {MIDDLE.map(({ tech, x, y, size, delay }) => (
                <span
                  className="competencies__node"
                  data-competency-node
                  key={tech.key}
                  style={{ "--x": `${x}%`, "--y": `${y}%`, "--float-delay": `${delay}s` } as CSSProperties}
                >
                  <span className="competencies__mark-holder">
                    <TechMark tech={tech} size={size} />
                  </span>
                </span>
              ))}
            </div>

            <div className="competencies__orbit competencies__orbit--core">
              {CORE.map(({ tech, x, y, size, delay }) => (
                <span
                  className="competencies__node competencies__node--core"
                  data-competency-node
                  key={tech.key}
                  style={{ "--x": `${x}%`, "--y": `${y}%`, "--float-delay": `${delay}s` } as CSSProperties}
                >
                  <span className="competencies__mark-holder">
                    <TechMark tech={tech} size={size} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* The four families, open: a number, a name, one line, the marks. */}
        <ol className="competencies-groups" data-reveal-stagger>
          {t.home.competencies.groups.map((group, index) => {
            const items = techByGroup(group.id as TechGroupId);
            return (
              <li className="competencies-group" key={group.id} data-reveal-item>
                <span className="competencies-group__index" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <div className="competencies-group__body">
                  <h3 className="competencies-group__title">{group.label}</h3>
                  <p className="competencies-group__note">{group.note}</p>
                </div>
                <ul className="competencies-group__list">
                  {items.map((tech) => (
                    <li key={tech.key}>
                      <TechMark tech={tech} size={LIST_MARK_SIZE} />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="competencies__foot">
          <Link href="/competences/" className="arrow-link competencies__cta">
            {t.home.competencies.cta}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
