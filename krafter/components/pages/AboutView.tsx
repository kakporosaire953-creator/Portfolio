"use client";

import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PageHead } from "@/components/layout/PageHead";
import { SectionHead } from "@/components/sections/SectionHead";
import { ContactBand } from "@/components/sections/ContactBand";
import { Story } from "@/components/sections/Story";
import { ArrowRight } from "@/components/navigation/Glyphs";
import { asset } from "@/lib/utils/asset";
import { EditorialNavigation } from "@/components/layout/EditorialNavigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import {
  academicPaths,
  communities,
  experiences,
  placeLabel,
} from "@/data/journey";

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * ABOUT — one continuous editorial page.
 *
 * Reading order is deliberate: who I am, what I study, where I learn in a team,
 * what I have done in the field, the work itself, and the brand story as the
 * closing chapter. The existing real portrait accompanies the introduction.
 */
export function AboutView() {
  const { t, locale } = useLocale();

  return (
    <InteriorPageLayout kind="about">
      <PageHead
        index="02"
        kicker={t.about.kicker}
        title={
          <>
            {t.about.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{t.about.title.split(" ").slice(-1)}</em>
          </>
        }
        lede={t.about.intro}
        meta={[
          {
            label: t.about.meta.discipline,
            value: t.about.meta.disciplineValue,
          },
          { label: t.about.meta.study, value: t.about.meta.studyValue },
          {
            label: t.contact.locationLabel,
            value: `${profile.city}, ${profile.country[locale]}`,
          },
        ]}
        morph={t.about.morph}
      />

      <EditorialNavigation
        items={[
          {
            id: "about-answer-title",
            label: { fr: "Présentation", en: "Introduction" },
          },
          {
            id: "about-academic-title",
            label: { fr: "Formation", en: "Education" },
          },
          {
            id: "about-communities-title",
            label: { fr: "Communautés", en: "Communities" },
          },
          {
            id: "about-experiences-title",
            label: { fr: "Sur le terrain", en: "Fieldwork" },
          },
          {
            id: "story-title",
            label: {
              fr: "L’histoire de THE KRAFTER",
              en: "The THE KRAFTER story",
            },
          },
        ]}
      />
      {/* DIRECT ANSWER — the identity in one paragraph, readable without any
          interaction. Generative engines quote this block; humans skim it. */}
      <section
        className="section-tight about-answer-section"
        aria-labelledby="about-answer-title"
      >
        <div className="shell">
          <div className="about-answer">
            <div className="about-answer__copy">
              <span className="section-index meta">
                {t.about.answer.kicker}
              </span>
              <h2 className="about-answer__title" id="about-answer-title">
                {t.about.answer.title}
              </h2>
              <p className="about-answer__body" data-reveal>
                {t.about.answer.body}
              </p>
            </div>
            <div>
              <figure className="about-portrait">
                <img
                  src={asset("/images/portrait-hero.jpg")}
                  alt={
                    locale === "fr"
                      ? "Portrait de Rosaire Kakpo, THE KRAFTER"
                      : "Portrait of Rosaire Kakpo, THE KRAFTER"
                  }
                  width={1254}
                  height={1254}
                />
                <figcaption className="meta">
                  Rosaire Kakpo · {profile.city}, {profile.country[locale]}
                </figcaption>
              </figure>
              <dl className="about-answer__facts">
                {t.about.answer.facts.map((fact) => (
                  <div className="about-answer__fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* IDENTIFICATION — an open definition list, no panel around it. */}
      <section
        className="section-tight about-identity-section"
        aria-label={t.about.identity.title}
      >
        <div className="shell">
          <dl className="about-identity">
            {t.about.identity.rows.map((row) => (
              <div className="about-identity__row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FORMATION ------------------------------------------------------- */}
      <section className="section-tight" aria-labelledby="about-academic-title">
        <div className="shell">
          <SectionHead
            index={t.about.academic.index}
            kicker={t.about.academic.kicker}
            meta={<span className="meta">{t.about.academic.note}</span>}
          >
            <h2 className="title-2" id="about-academic-title">
              {t.about.academic.title}
            </h2>
          </SectionHead>

          <p className="lede about-section__intro" data-reveal>
            {t.about.academic.intro}
          </p>

          <ol className="academic-track" data-reveal-stagger>
            {academicPaths.map((path, index) => (
              <li className="academic-node" key={path.id} data-reveal-item>
                <span className="academic-node__index" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <div className="academic-node__body">
                  <h3 className="academic-node__institution">
                    {path.institution}
                  </h3>
                  <dl className="academic-node__facts">
                    <div>
                      <dt>{t.about.academic.programmeLabel}</dt>
                      <dd>{path.programme[locale]}</dd>
                    </div>
                    <div>
                      <dt>{t.about.academic.levelLabel}</dt>
                      <dd>{path.level[locale]}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMMUNAUTÉS ----------------------------------------------------- */}
      <section className="section" aria-labelledby="about-communities-title">
        <div className="shell">
          <SectionHead
            index={t.about.communities.index}
            kicker={t.about.communities.kicker}
            meta={
              <span className="meta">{t.about.communities.resultNote}</span>
            }
          >
            <h2 className="title-2" id="about-communities-title">
              {t.about.communities.title}
            </h2>
          </SectionHead>

          <p className="lede about-section__intro" data-reveal>
            {t.about.communities.intro}
          </p>

          <div className="community-grid" data-reveal-stagger>
            {communities.map((community) => (
              <article
                className={
                  community.featured
                    ? "community-card is-featured"
                    : "community-card"
                }
                key={community.id}
                data-reveal-item
              >
                <header className="community-card__head">
                  <h3 className="community-card__name">{community.name}</h3>
                  <span className="community-card__role">
                    {community.role[locale]}
                  </span>
                  {community.featured ? (
                    <span className="community-card__flag">
                      {t.about.communities.flagshipLabel}
                    </span>
                  ) : null}
                </header>
                <p className="community-card__text">
                  {community.summary[locale]}
                </p>

                {community.results.length > 0 ? (
                  <div className="community-card__results">
                    <span className="meta">
                      {t.about.communities.resultsLabel}
                    </span>
                    <ol className="podium">
                      {community.results.map((result) => (
                        <li className="podium__item" key={result.place}>
                          <span className="podium__place" aria-hidden="true">
                            {result.place}
                          </span>
                          <span className="podium__body">
                            <span className="podium__label">
                              {result.label[locale]}
                            </span>
                            <span className="podium__note">
                              {placeLabel(result.place, locale)}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HACKATHONS & EXPÉRIENCES ----------------------------------------- */}
      <section
        className="section-tight"
        aria-labelledby="about-experiences-title"
      >
        <div className="shell">
          <SectionHead
            index={t.about.experiences.index}
            kicker={t.about.experiences.kicker}
            meta={<span className="meta">{t.about.experiences.teamNote}</span>}
          >
            <h2 className="title-2" id="about-experiences-title">
              {t.about.experiences.title}
            </h2>
          </SectionHead>

          <p className="lede about-section__intro" data-reveal>
            {t.about.experiences.intro}
          </p>

          <ul className="experience-list" data-reveal-stagger>
            {experiences.map((experience) => (
              <li
                className={`experience-row experience-row--${experience.kind}`}
                key={experience.id}
                data-reveal-item
              >
                <span className="experience-row__kind">
                  <span className="experience-row__dot" aria-hidden="true" />
                  {t.about.experiences.kinds[experience.kind]}
                </span>
                <h3 className="experience-row__name">
                  {experience.name}
                  {/* The year only when the name does not already carry it. */}
                  {experience.year &&
                  !experience.name.includes(experience.year) ? (
                    <span className="experience-row__year">
                      {experience.year}
                    </span>
                  ) : null}
                </h3>
                <p className="experience-row__detail">
                  {experience.detail[locale]}
                </p>
                {experience.placement ? (
                  <span className="experience-row__placement">
                    <span className="meta">
                      {t.about.experiences.placementLabel}
                    </span>
                    {experience.placement[locale]}
                  </span>
                ) : (
                  <span
                    className="experience-row__placement is-empty"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONVICTIONS ----------------------------------------------------- */}
      <section className="section" aria-labelledby="about-philosophy-title">
        <div className="shell">
          <SectionHead
            index={t.about.philosophy.index}
            kicker={t.about.philosophy.kicker}
          >
            <h2 className="title-2" id="about-philosophy-title">
              {t.about.philosophy.title}
            </h2>
          </SectionHead>

          <div className="philosophy-grid" data-reveal-stagger>
            {t.about.philosophy.items.map((item, index) => (
              <article
                className="philosophy-card"
                key={item.title}
                data-reveal-item
              >
                <span className="philosophy-card__index" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <div className="philosophy-card__body">
                  <h3 className="philosophy-card__title">{item.title}</h3>
                  <p className="philosophy-card__text">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROCHE -------------------------------------------------------- */}
      <section className="section-tight" aria-labelledby="about-approach-title">
        <div className="shell">
          <SectionHead
            index={t.about.approach.index}
            kicker={t.about.approach.kicker}
          >
            <h2 className="title-2" id="about-approach-title">
              {t.about.approach.title}
            </h2>
          </SectionHead>

          <div className="approach-grid">
            <p className="lede" data-reveal>
              {t.about.approach.text}
            </p>
            <ul className="approach-list" data-reveal-stagger>
              {t.about.approach.bullets.map((bullet) => (
                <li key={bullet} data-reveal-item>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TRAJECTOIRE ----------------------------------------------------- */}
      <section className="section-tight" aria-labelledby="about-path-title">
        <div className="shell">
          <SectionHead
            index={t.about.path.index}
            kicker={t.about.path.kicker}
            meta={<span className="meta">{t.about.path.note}</span>}
          >
            <h2 className="title-2" id="about-path-title">
              {t.about.path.title}
            </h2>
          </SectionHead>

          <div className="path-list" data-reveal-stagger>
            {t.about.path.chapters.map((chapter, index) => (
              <article
                className="path-item"
                key={chapter.label}
                data-reveal-item
              >
                <span className="path-item__index" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="path-item__label">{chapter.label}</span>
                <h3 className="path-item__title">{chapter.title}</h3>
                <p className="path-item__text">{chapter.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ------------------------------------------------------------- */}
      <section className="section-tight" aria-labelledby="about-faq-title">
        <div className="shell">
          <SectionHead index={t.about.faq.index} kicker={t.about.faq.kicker}>
            <h2 className="title-2" id="about-faq-title">
              {t.about.faq.title}
            </h2>
          </SectionHead>

          <p className="lede about-section__intro" data-reveal>
            {t.about.faq.intro}
          </p>

          <div className="about-faq" data-reveal-stagger>
            {t.about.faq.items.map((item) => (
              <article
                className="about-faq__item"
                key={item.question}
                data-reveal-item
              >
                <h3 className="about-faq__question">{item.question}</h3>
                <p className="about-faq__answer">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETS SÉLECTIONNÉS — the work, right before the name behind it. */}
      <section className="section" aria-labelledby="about-projects-title">
        <div className="shell">
          <SectionHead
            index={t.about.selected.index}
            kicker={t.about.selected.kicker}
            meta={
              <Link href="/projets" className="arrow-link">
                {t.common.ctaProjects}
                <ArrowRight size={13} />
              </Link>
            }
          >
            <h2 className="title-2" id="about-projects-title">
              {t.home.selected.title}
            </h2>
          </SectionHead>

          <ol className="about-projects" data-reveal-stagger>
            {projects.map((project) => (
              <li
                className="about-projects__row"
                key={project.slug}
                data-reveal-item
              >
                <span className="about-projects__index" aria-hidden="true">
                  {project.index}
                </span>
                <Link
                  href={`/projets/${project.slug}`}
                  className="about-projects__link"
                >
                  <span className="about-projects__title">{project.title}</span>
                  <span className="about-projects__tagline">
                    {project.tagline[locale]}
                  </span>
                </Link>
                <span className="about-projects__year meta">
                  {project.year}
                </span>
                <Link
                  href={`/projets/${project.slug}`}
                  className="about-projects__cta"
                >
                  {t.common.viewCase}
                  <ArrowRight size={12} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* THE KRAFTER — the closing chapter. One canonical version site-wide. */}
      <Story />

      <ContactBand />
    </InteriorPageLayout>
  );
}
