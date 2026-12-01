"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { services } from "@/data/services";
import { SectionHead } from "./SectionHead";
import { ArrowUpRight } from "@/components/navigation/Glyphs";
import { useReducedMotion } from "@/lib/utils/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * SERVICES — a scroll-active editorial list.
 *
 * The list already had no cards; what it lacked was a position. As the visitor
 * moves through it, the row crossing the middle of the viewport becomes the
 * active one: its index is echoed in a sticky counter, its type gains weight
 * and ink, and the others recede slightly. Nothing moves, nothing resizes in a
 * way that shifts layout, and every row stays fully readable and clickable the
 * whole time — the active state is emphasis, never a gate.
 *
 * Why IntersectionObserver rather than one ScrollTrigger per row: it is one
 * observer, no scroll handler, and the browser does the intersection maths.
 */
export function ServicesIndex() {
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const rowsRef = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    if (reduced) return;
    const rows = rowsRef.current.filter((row): row is HTMLAnchorElement => Boolean(row));
    if (rows.length === 0) return;

    // A band across the middle of the viewport: the row crossing it is the one
    // being read. Rows are taller than the band, so two can intersect at once
    // during a transition — the one whose centre is nearest the line wins,
    // otherwise the counter jumps backwards while scrolling forwards.
    const LINE = 0.5;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const viewportLine = window.innerHeight * LINE;
      let best = -1;
      let bestDistance = Infinity;
      rows.forEach((row, index) => {
        const rect = row.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const centre = rect.top + rect.height / 2;
        const distance = Math.abs(centre - viewportLine);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      if (best >= 0) setActive((current) => (current === best ? current : best));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduced]);

  return (
    <section className="section-tight services-index" aria-labelledby="services-preview-title">
      <div className="shell">
        <SectionHead index={t.home.services.index} kicker={t.home.services.kicker}>
          <h2 className="title-2" id="services-preview-title">
            {t.home.services.title}
          </h2>
          <p className="body-sm" style={{ maxWidth: "34rem" }}>
            {t.home.services.intro}
          </p>
        </SectionHead>

        <div className="services-index__body">
          {/* The counter is the list's position, written once. It is decorative
              (the rows carry their own numbers) and hidden from the reader. */}
          <div className="services-index__counter" aria-hidden="true">
            <span className="services-index__counter-value">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="services-index__counter-total">
              {String(services.length).padStart(2, "0")}
            </span>
            <span className="services-index__counter-rule" />
          </div>

          <div className="service-rows services-index__rows">
            {services.map((service, index) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className={cn("service-row", index === active && "is-active")}
                data-active={index === active}
                ref={(node) => {
                  rowsRef.current[index] = node;
                }}
              >
                <span className="service-row__index">{service.index}</span>
                <span className="service-row__title">{service.title[locale]}</span>
                <span className="service-row__tagline">{service.tagline[locale]}</span>
                <span className="service-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="center-cta">
          <Link href="/services" className="arrow-link">
            {t.home.services.cta}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
