"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { SectionHead } from "./SectionHead";
import { ArrowRight } from "@/components/navigation/Glyphs";
import { communities, experiences, placeLabel } from "@/data/journey";

/**
 * JOURNEY TEASER — the homepage's single window onto the About page.
 *
 * It is a teaser by design: one line of context, three counters, the flagship
 * community result and the full list of field experiences kept to a compact
 * editorial list. The long-form story stays on /a-propos.
 */
export function JourneyTeaser() {
  const { t, locale } = useLocale();
  const innerbuild = communities.find((community) => community.featured);

  return (
    <section className="section-tight journey-teaser" aria-labelledby="journey-teaser-title">
      <div className="shell">
        <SectionHead
          index={t.home.journey.index}
          kicker={t.home.journey.kicker}
          meta={
            <Link href="/a-propos" className="arrow-link">
              {t.home.journey.cta}
              <ArrowRight size={13} />
            </Link>
          }
        >
          <h2 className="title-2" id="journey-teaser-title">
            {t.home.journey.title}
          </h2>
        </SectionHead>

        <div className="journey-teaser__grid">
          <div className="journey-teaser__lead">
            <p className="lede" data-reveal>
              {t.home.journey.intro}
            </p>

            <dl className="journey-stats" data-reveal-stagger>
              {t.home.journey.stats.map((stat) => (
                <div className="journey-stat" key={stat.label} data-reveal-item>
                  <dt>{stat.label}</dt>
                  <dd>
                    <span className="journey-stat__value">{stat.value}</span>
                    <span className="journey-stat__hint">{stat.hint}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {innerbuild ? (
              <div className="journey-flagship" data-reveal>
                <span className="meta">{t.home.journey.resultsLabel}</span>
                <div className="journey-flagship__places">
                  {innerbuild.results.map((result) => (
                    <span className="journey-place" key={result.place}>
                      <span className="journey-place__num" aria-hidden="true">
                        {result.place}
                      </span>
                      <span className="journey-place__label">{placeLabel(result.place, locale)}</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <ul className="journey-list" data-reveal-stagger>
            {experiences.map((experience) => (
              <li className={`journey-list__row journey-list__row--${experience.kind}`} key={experience.id} data-reveal-item>
                <span className="journey-list__kind">{t.about.experiences.kinds[experience.kind]}</span>
                <span className="journey-list__name">{experience.name}</span>
                {experience.placement ? (
                  <span className="journey-list__tag">{experience.placement[locale]}</span>
                ) : (
                  <span className="journey-list__tag is-muted">{experience.year ?? ""}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
