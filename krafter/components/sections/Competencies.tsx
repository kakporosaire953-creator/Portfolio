"use client";

import Link from "next/link";
import { useRef } from "react";
import type { CSSProperties } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { ArrowUpRight } from "@/components/navigation/Glyphs";
import { techByGroup, type Tech, type TechGroupId } from "@/data/techStack";
import { useGsap } from "@/lib/animations/gsap/useGsap";
import { gsap } from "@/lib/animations/gsap/register";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";

/**
 * COMPETENCIES — the homepage's competencies chapter.
 *
 * Left: an eyebrow, one large heading, a short paragraph. Right: the real brand
 * marks of the tools actually declared on /competences, arranged as a
 * constellation — varied sizes, thin orbits, a slow ambient drift, no container
 * of any kind (no card, no panel, no border box). Below: the four families as
 * open numbered groups separated by hairlines.
 *
 * Nothing here is invented: `data/techStack.ts` is generated from the official
 * simple-icons artwork and is a subset of `skillGroups` (data/services.ts).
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

/** Deterministic ring layout: no random, so server and client agree. */
function ring(group: TechGroupId, radius: number, startDeg: number, sizes: number[]): Placement[] {
  const items = techByGroup(group);
  const step = 360 / items.length;
  return items.map((tech, index) => {
    const angle = ((startDeg + index * step) * Math.PI) / 180;
    // Two decimals is the display limit; the extra digits only made the markup
    // longer without moving a pixel.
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

const OUTER = ring("creative", 38.5, -96, [54, 44, 50, 40, 46]);
const MIDDLE = ring("frontend", 25, -70, [38, 46, 34, 42, 48, 36, 44]);
const CORE = ring("data", 13.5, -120, [34, 40]).concat(ring("tools", 13.5, 30, [36, 32]));

const pad = (value: number) => String(value).padStart(2, "0");

const SIZE_BY_GROUP: Record<TechGroupId, number> = {
  frontend: 40,
  creative: 42,
  data: 34,
  tools: 32,
};

function TechMark({ tech, size }: { tech: Tech; size: number }) {
  return (
    <span
      className="competencies-mark"
      style={{ "--mark-size": `${size}px`, "--brand": tech.hex } as CSSProperties}
    >
      <svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false">
        <path d={tech.path} fill="currentColor" />
      </svg>
      <span className="competencies-mark__name">{tech.name}</span>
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
      if (reduced) return;
      const nodes = gsap.utils.toArray<HTMLElement>("[data-competency-node]", scope);
      const orbits = gsap.utils.toArray<HTMLElement>("[data-competency-orbit]", scope);

      // Entrance: the constellation assembles from the centre outwards. One
      // ScrollTrigger, once, transform and opacity only.
      const trigger = { trigger: stageRef.current, start: "top 88%", once: true };
      // clearProps matters here: each node is centred by a percentage translate in
      // CSS, and an inline pixel matrix left behind by GSAP would stop following
      // the ring on resize.
      gsap.from(orbits, {
        scale: 0.92,
        autoAlpha: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.08,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: trigger,
      });
      gsap.from(nodes, {
        scale: 0.84,
        autoAlpha: 0,
        duration: 0.85,
        ease: "expo.out",
        stagger: { each: 0.04, from: "center" },
        clearProps: "transform,opacity,visibility",
        scrollTrigger: trigger,
      });
    },
    [reduced],
    sectionRef,
  );

  const placements = OUTER.concat(MIDDLE, CORE);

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

          {/* The constellation: decorative structure around real marks. The
              open groups below carry the meaning, so this stage is hidden from
              assistive technology and nothing is lost without it. */}
          <div className="competencies__stage" ref={stageRef} aria-hidden="true">
            <span className="competencies__orbit-line competencies__orbit-line--outer" />
            <span className="competencies__orbit-line competencies__orbit-line--middle" />
            <span className="competencies__disc" />

            <div className="competencies__orbit competencies__orbit--outer" data-competency-orbit>
              {OUTER.map(({ tech, x, y, size, delay }) => (
                <span
                  className="competencies__node"
                  data-competency-node
                  key={tech.key}
                  style={{ "--x": `${x}%`, "--y": `${y}%`, "--float-delay": `${delay}s` } as CSSProperties}
                >
                  <TechMark tech={tech} size={size} />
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
                  <TechMark tech={tech} size={size} />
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
                  <TechMark tech={tech} size={size} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* The four families, open: a number, a name, one line, the marks.
            No cards, no panels, no repeated boxes. */}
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
                      <TechMark tech={tech} size={SIZE_BY_GROUP[tech.group]} />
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
