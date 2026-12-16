"use client";

import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";

import Link from "next/link";
import { useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PageHead } from "@/components/layout/PageHead";
import { SectionHead } from "@/components/sections/SectionHead";
import { ContactBand } from "@/components/sections/ContactBand";
import { articles } from "@/data/articles";
import { ArrowRight } from "@/components/navigation/Glyphs";
import { profile } from "@/data/profile";

export function BlogView() {
  const { t, locale } = useLocale();
  const [category, setCategory] = useState<string | null>(null);
  const categories = [...new Set(articles.map((article) => article.topic.fr))];
  const visible = category
    ? articles.filter((article) => article.topic.fr === category)
    : articles;

  return (
    <InteriorPageLayout kind="blog">
      <PageHead
        index="06"
        kicker={t.blog.kicker}
        title={
          <>
            {t.blog.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{t.blog.title.split(" ").slice(-1)}</em>
          </>
        }
        lede={
          articles.length
            ? locale === "fr"
              ? "Notes sur le design d’interface, le frontend et la construction de produits numériques. Des choix, des essais et des retours de terrain."
              : "Notes on interface design, frontend and digital product work. Decisions, experiments and field notes."
            : t.blog.intro
        }
        meta={[
          { label: t.blog.kicker, value: `${articles.length}` },
          {
            label: locale === "fr" ? "Lecture" : "Reading",
            value:
              locale === "fr"
                ? "Design · Code · Produit"
                : "Design · Code · Product",
          },
        ]}
        morph={t.blog.morph}
      />

      <section className="section-tight">
        <div className="shell">
          {categories.length ? (
            <div
              className="projects-filters"
              role="group"
              aria-label={
                locale === "fr" ? "Catégories du journal" : "Journal categories"
              }
            >
              <button
                className="projects-filter"
                aria-pressed={category === null}
                onClick={() => setCategory(null)}
              >
                {locale === "fr" ? "Tout" : "All"}
              </button>
              {categories.map((item) => (
                <button
                  className="projects-filter"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {articles.find((article) => article.topic.fr === item)?.topic[
                    locale
                  ] ?? item}
                </button>
              ))}
            </div>
          ) : null}
          {articles.length === 0 ? (
            <div className="blog-empty" data-reveal>
              <span className="blog-empty__badge">
                <span className="orange-dot" aria-hidden="true" />
                {locale === "fr"
                  ? "Journal en préparation"
                  : "Journal in preparation"}
              </span>
              <h2 className="blog-empty__title">{t.blog.emptyTitle}</h2>
              <p className="blog-empty__text">{t.blog.emptyText}</p>
              <a
                href={`mailto:${profile.email}`}
                className="arrow-link"
                style={{ marginTop: "0.6rem" }}
              >
                {t.blog.cta}
                <ArrowRight size={13} />
              </a>
            </div>
          ) : (
            <div className="article-list">
              {visible.map((article) => (
                <article className="article-list__item" key={article.slug}>
                  <div className="meta">
                    <span>{article.topic[locale]}</span>
                    <br />
                    <time dateTime={article.publishedAt}>
                      {new Intl.DateTimeFormat(locale, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      }).format(new Date(article.publishedAt))}
                    </time>{" "}
                    · {article.readingMinutes} min
                  </div>
                  <div className="article-list__copy">
                    <h2 className="title-2">
                      <Link href={`/blog/${article.slug}/`}>
                        {article.title[locale]}
                      </Link>
                    </h2>
                    <p>{article.excerpt[locale]}</p>
                    <Link
                      className="arrow-link"
                      href={`/blog/${article.slug}/`}
                    >
                      {locale === "fr" ? "Lire l’article" : "Read article"} →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <SectionHead
            index="02"
            kicker={t.blog.upcomingTitle}
            meta={<span className="meta">{t.blog.upcomingNote}</span>}
          >
            <h2 className="title-2">{t.blog.upcomingTitle}</h2>
          </SectionHead>

          <div className="blog-upcoming" data-reveal>
            {t.blog.upcoming.map((topic, index) => (
              <div className="blog-upcoming__item" key={topic.title}>
                <span className="blog-upcoming__index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="blog-upcoming__title">
                  {topic.title}
                  <span
                    className="meta"
                    style={{ display: "block", marginTop: "0.25rem" }}
                  >
                    {t.blog.upcomingNote}
                  </span>
                </span>
                <span className="blog-upcoming__topic">{topic.topic}</span>
              </div>
            ))}
          </div>

          <div
            className="blog-empty is-subscribe"
            style={{ marginTop: "2rem" }}
            data-reveal
          >
            <h2 className="blog-empty__title">{t.blog.subscribeTitle}</h2>
            <p className="blog-empty__text">{t.blog.subscribeText}</p>
            <a
              href={`mailto:${profile.email}?subject=Journal%20THE%20KRAFTER`}
              className="btn btn--ghost btn--sm"
              style={{ justifySelf: "start" }}
            >
              {t.blog.cta}
              <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </section>

      <ContactBand />
    </InteriorPageLayout>
  );
}
