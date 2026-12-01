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

    // A band across the middle of the viewport: the row inside it is active.
    // -42% top / -42% bottom leaves a 16% strip, which is the reading line.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = rows.indexOf(entry.target as HTMLAnchorElement);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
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
