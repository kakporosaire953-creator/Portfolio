import type { Metadata } from "next";
import NotFoundView from "@/components/pages/NotFoundView";
import { fr } from "@/data/translations";
import { OG_IMAGE } from "@/lib/seo";

/**
 * The 404 page. It is a server component so it can carry its own metadata: the
 * page must say `noindex` and must not advertise the homepage title, or a
 * search engine could read it as a thin copy of the home page. It declares no
 * canonical either: an error page is not an alternative address for anything.
 */
export const metadata: Metadata = {
  title: fr.meta.notFound.title,
  description: fr.meta.notFound.description,
  // `canonical: null` cancels the homepage canonical inherited from the root
  // layout: an error page is not an alternative address for anything.
  alternates: { canonical: null },
  // Next emits its own `noindex` for this page, and its tag comes first; a
  // second robots tag from this file would only be noise next to it.
  openGraph: {
    title: fr.meta.notFound.title,
    description: fr.meta.notFound.description,
    images: [OG_IMAGE],
  },
};

export default function NotFound() {
  return <NotFoundView />;
}
