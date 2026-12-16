"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";
import { PageHead } from "@/components/layout/PageHead";
import { ContactBand } from "@/components/sections/ContactBand";
import type { Article } from "@/data/articles";

export function ArticleView({
  article,
  related,
}: {
  article: Article;
  related: Article[];
}) {
  const { locale } = useLocale();
  const tr = (fr: string, en: string) => (locale === "fr" ? fr : en);
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(article.publishedAt));
  return (
    <InteriorPageLayout kind="article">
      <div className="shell article-back">
        <Link href="/blog/" className="arrow-link">
          ← {tr("Tous les articles", "All articles")}
        </Link>
      </div>
      <PageHead
        index="06"
        kicker={article.topic[locale]}
        title={article.title[locale]}
        lede={article.excerpt[locale]}
        meta={[
          { label: tr("Publié le", "Published"), value: date },
          {
            label: tr("Lecture", "Reading time"),
            value: `${article.readingMinutes} min`,
          },
        ]}
      />
      <div className="shell article-layout">
        <details className="article-toc" open>
          <summary className="meta">
            {tr("Dans cet article", "In this article")}
          </summary>
          <nav aria-label={tr("Sommaire de l’article", "Article contents")}>
            {article.sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title[locale]}
              </a>
            ))}
          </nav>
        </details>
        <article className="article-content" aria-label={article.title[locale]}>
          {article.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title[locale]}</h2>
              {section.blocks.map((block, index) => {
                switch (block.type) {
                  case "paragraph":
                    return <p key={index}>{block.text[locale]}</p>;
                  case "heading":
                    return (
                      <h3 id={block.id} key={index}>
                        {block.text[locale]}
                      </h3>
                    );
                  case "separator":
                    return <hr key={index} />;
                  case "code":
                    return (
                      <figure key={index}>
                        <figcaption className="meta">
                          {block.caption?.[locale] ?? block.language}
                        </figcaption>
                        <pre tabIndex={0} aria-label={block.language}>
                          <code>{block.code}</code>
                        </pre>
                      </figure>
                    );
                  case "image":
                    return (
                      <figure key={index}>
                        <img
                          src={block.src}
                          alt={block.alt[locale]}
                          width={block.width}
                          height={block.height}
                          loading="lazy"
                          decoding="async"
                        />
                        {block.caption ? (
                          <figcaption className="body-sm">
                            {block.caption[locale]}
                          </figcaption>
                        ) : null}
                      </figure>
                    );
                }
              })}
            </section>
          ))}
        </article>
      </div>
      {related.length ? (
        <section
          className="shell editorial-section"
          aria-labelledby="related-articles-title"
        >
          <h2 className="title-2" id="related-articles-title">
            {tr("Poursuivre la lecture", "Keep reading")}
          </h2>
          <div className="article-list">
            {related.map((item) => (
              <Link
                className="article-list__item"
                key={item.slug}
                href={`/blog/${item.slug}/`}
              >
                <span className="meta">{item.topic[locale]}</span>
                <span className="title-3">{item.title[locale]} ↗</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <ContactBand />
    </InteriorPageLayout>
  );
}
