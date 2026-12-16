import type { Localized } from "./projects";
import published from "./articles.json";

export type ArticleBlock =
  | { type: "paragraph"; text: Localized }
  | { type: "heading"; id: string; text: Localized }
  | { type: "code"; language: string; code: string; caption?: Localized }
  | {
      type: "image";
      src: string;
      alt: Localized;
      width: number;
      height: number;
      caption?: Localized;
    }
  | { type: "separator" };
export type ArticleSection = {
  id: string;
  title: Localized;
  blocks: ArticleBlock[];
};
export type Article = {
  slug: string;
  title: Localized;
  excerpt: Localized;
  topic: Localized;
  publishedAt: string;
  readingMinutes: number;
  sections: ArticleSection[];
  relatedSlugs?: string[];
};

/** Real publications only. Empty means no article URL is exported or indexed. */
export const articles = published as Article[];

// Fail the build on malformed or misleading publication records.
const slugs = new Set<string>();
for (const article of articles) {
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) ||
    slugs.has(article.slug)
  )
    throw new Error("Invalid or duplicate article slug");
  slugs.add(article.slug);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt) ||
    Number.isNaN(Date.parse(article.publishedAt)) ||
    article.readingMinutes < 1 ||
    !article.sections.length
  )
    throw new Error(`Incomplete article: ${article.slug}`);
  const ids = article.sections.flatMap((section) => [
    section.id,
    ...section.blocks
      .filter((block) => block.type === "heading")
      .map((block) => block.id),
  ]);
  if (
    new Set(ids).size !== ids.length ||
    ids.some((id) => !/^[-a-z0-9]+$/.test(id))
  )
    throw new Error(`Invalid article anchors: ${article.slug}`);
}
export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
