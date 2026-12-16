import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/pages/ArticleView";
import { JsonLd } from "@/components/seo/JsonLd";
import { articles, getArticle } from "@/data/articles";
import {
  breadcrumb,
  pageMetadata,
  PERSON_ID,
  sitePage,
  WEBSITE_ID,
} from "@/lib/seo";

export const dynamicParams = false;
export const dynamic = "force-static";
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article)
    return { title: "Article introuvable", robots: { index: false } };
  return pageMetadata({
    title: `${article.title.fr} — THE KRAFTER`,
    description: article.excerpt.fr,
    path: `/blog/${article.slug}`,
    type: "article",
  });
}
export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const related = articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (article.relatedSlugs?.includes(item.slug) ||
          item.topic.fr === article.topic.fr),
    )
    .slice(0, 3);
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Journal", path: "/blog" },
          { name: article.title.fr, path: `/blog/${article.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title.fr,
          description: article.excerpt.fr,
          url: sitePage(`/blog/${article.slug}`),
          mainEntityOfPage: sitePage(`/blog/${article.slug}`),
          datePublished: article.publishedAt,
          inLanguage: "fr",
          author: { "@id": PERSON_ID },
          isPartOf: { "@id": WEBSITE_ID },
        }}
      />
      <ArticleView article={article} related={related} />
    </>
  );
}
