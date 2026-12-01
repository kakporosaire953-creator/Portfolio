import type { Metadata } from "next";
import { BlogView } from "@/components/pages/BlogView";
import { JsonLd } from "@/components/seo/JsonLd";
import { fr } from "@/data/translations";
import { breadcrumb, pageMetadata } from "@/lib/seo";

/**
 * No article is published yet, so this page has nothing to offer a search
 * engine: it stays crawlable (the navigation links to it) but out of the index,
 * and out of the sitemap. Publishing the first article means flipping this.
 */
export const metadata: Metadata = pageMetadata({
  title: fr.meta.blog.title,
  description: fr.meta.blog.description,
  path: "/blog",
  indexable: false,
});

const crumbs = breadcrumb([{ name: "Journal", path: "/blog" }]);

export default function BlogPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <BlogView />
    </>
  );
}
