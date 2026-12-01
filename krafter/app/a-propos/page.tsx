import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";
import { JsonLd } from "@/components/seo/JsonLd";
import { fr } from "@/data/translations";
import { breadcrumb, pageMetadata, profilePageGraph, aboutFaqGraph } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: fr.meta.about.title,
  description: fr.meta.about.description,
  path: "/a-propos",
});

const crumbs = breadcrumb([{ name: "À propos", path: "/a-propos" }]);

/**
 * ProfilePage: this is genuinely a page about one person, which is exactly
 * what Google's profile-page guidance describes. The entity itself is declared
 * once in the root graph and referenced here by @id.
 */
const profilePage = profilePageGraph({
  name: fr.meta.about.title,
  description: fr.meta.about.description,
});

/**
 * The FAQ block, marked up as FAQPage. Every answer is visible on the page, so
 * the markup and the content always say the same thing.
 */
const faq = aboutFaqGraph(fr.about.faq.items);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={profilePage} />
      <JsonLd data={faq} />
      <AboutView />
    </>
  );
}
