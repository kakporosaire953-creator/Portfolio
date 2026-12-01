import type { Metadata } from "next";
import { profile } from "@/data/profile";

/**
 * One place for everything search engines and social cards read.
 *
 * The canonical production URL is the Vercel deployment. Set
 * `NEXT_PUBLIC_SITE_URL` when the portfolio moves to its own domain: every
 * canonical, sitemap entry and Open Graph URL follows automatically.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kakpo-rosaire.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "THE KRAFTER";

/**
 * Google Search Console ownership proof, URL-prefix property.
 *
 * It lives here rather than inline in the layout so the value can be compared
 * with the one in the Search Console, and rotated in one place if the token
 * ever changes. It is a public identifier, not a secret: it only proves that
 * whoever deploys this site controls the property.
 */
export const GOOGLE_SITE_VERIFICATION = "akszElkvlXDFlrXOR-3T8rtxnmCTRCg8bRTDEHmXoWc";

/**
 * Canonical form of an in-site path.
 *
 * The static export serves every page as `directory/index.html`, so the URL
 * that actually answers without a redirect is `/a-propos/`, not `/a-propos`.
 * A canonical pointing at the redirecting form would fight the URL the server
 * actually serves, so all absolute URLs are built here. The root stays `/`.
 */
export function sitePage(path = "/"): string {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? `${SITE_URL}/` : `${SITE_URL}${clean}/`;
}

export const SITE_TITLE =
  "Rosaire Kakpo — Développeur Frontend & UI/UX Designer au Bénin | THE KRAFTER";

export const SITE_DESCRIPTION =
  "Découvrez Rosaire Kakpo, développeur Frontend et designer UI/UX basé au Bénin. Explorez ses projets web, ses interfaces React et Next.js, son approche design et ses expériences numériques.";

/**
 * The identity in one sentence, reused by structured data and by the answer
 * block on the About page, so the site never tells two versions of the story.
 */
export const SITE_IDENTITY_FR =
  "Rosaire Kakpo, connu sous le nom THE KRAFTER, est un développeur frontend et designer UI/UX basé au Bénin. Il conçoit et développe des interfaces web en React et Next.js, étudie à l’Institut Universitaire Les Cours Sonou (deuxième année) et en anglais à la FLLAC (deuxième année), et participe à des communautés tech et à des hackathons comme The InnerBuild, le MIABE Hackathon, les Arduino Days et la piscine immersive Epitech.";

export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Portrait de Rosaire Kakpo et identité THE KRAFTER, développeur frontend et designer UI/UX au Bénin",
};

/**
 * The date the content itself last changed. Bump it when you edit copy, add a
 * project or publish an article: the sitemap uses it as `lastModified`.
 * Writing `new Date()` here instead would claim every page changed on every
 * build, which is exactly what search engines learn to ignore.
 */
export const SITE_UPDATED = "2026-10-26";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORG_ID = `${SITE_URL}/#krafter`;

/**
 * Languages the site really serves. The interface translates on the same URL,
 * so there is no `/en` route to declare: publishing hreflang pointing at URLs
 * that do not exist is worse than publishing none. This list is used for
 * `inLanguage`, `availableLanguage` and the locale metadata only.
 */
export const SITE_LANGUAGES = ["fr", "en"] as const;

type PageMetaInput = {
  title: string;
  description: string;
  /** Route without trailing slash, e.g. "/projets". */
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "profile";
  keywords?: string[];
  /** Set to false for pages that must stay out of the index. */
  indexable?: boolean;
};

/**
 * Complete metadata for a page: title, description, canonical, Open Graph and
 * Twitter card. Every page gets all four, so a shared link never falls back to
 * a half-empty card.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  keywords,
  indexable = true,
}: PageMetaInput): Metadata {
  const clean = path === "/" ? "/" : path;
  const url = sitePage(clean);
  // Next.js prefixes the deployment base path onto metadata images itself,
  // so these stay root-relative and are never doubled.
  const ogImage = image
    ? {
        url: image.url,
        width: image.width ?? OG_IMAGE.width,
        height: image.height ?? OG_IMAGE.height,
        alt: image.alt ?? title,
      }
    : OG_IMAGE;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: indexable
      ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
      : { index: false, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: "fr_FR",
      alternateLocale: ["en_US"],
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

/** Everything Rosaire actually works with, stated the same way everywhere. */
export const KNOWS_ABOUT = [
  "Frontend development",
  "UI/UX design",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "GSAP",
  "anime.js",
  "Three.js",
  "Design systems",
  "Accessibility",
  "Performance web",
  "Supabase",
  "Firebase",
  "Git",
  "Vercel",
];

/**
 * Person + WebSite graph, injected once in the root layout.
 *
 * Only verified profiles go into `sameAs`: a wrong or dead profile URL weakens
 * the entity instead of strengthening it. Today that is the GitHub account.
 */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.fullName,
        givenName: profile.firstName,
        familyName: profile.lastName,
        alternateName: SITE_NAME,
        url: sitePage("/"),
        mainEntityOfPage: sitePage("/a-propos"),
        image: `${SITE_URL}/images/portrait-hero.jpg`,
        jobTitle: "Frontend Developer × UI/UX Designer",
        description: SITE_IDENTITY_FR,
        email: `mailto:${profile.email}`,
        sameAs: [profile.github],
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.city,
          addressCountry: "BJ",
        },
        nationality: { "@type": "Country", name: "Bénin" },
        knowsLanguage: ["fr", "en"],
        knowsAbout: KNOWS_ABOUT,
        affiliation: [
          {
            "@type": "EducationalOrganization",
            name: "Institut Universitaire Les Cours Sonou",
            description: "Deuxième année d’études.",
          },
          {
            "@type": "EducationalOrganization",
            name: "FLLAC",
            description: "Deuxième année d’anglais.",
          },
          { "@type": "Organization", name: "The InnerBuild" },
          { "@type": "Organization", name: "Excellence Team" },
          { "@type": "Organization", name: "Lynus Labo" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: sitePage("/"),
        name: SITE_NAME,
        alternateName: `${profile.fullName} Portfolio`,
        inLanguage: SITE_LANGUAGES,
        description: SITE_DESCRIPTION,
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
    ],
  };
}

/** ProfilePage graph for the About page: Google reads it as the profile page. */
export function profilePageGraph(input: { name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": sitePage("/a-propos") + "#profilepage",
    url: sitePage("/a-propos"),
    name: input.name,
    description: input.description,
    inLanguage: "fr",
    isPartOf: { "@id": WEBSITE_ID },
    // The Person is described once, in the site graph. Here it is only
    // referenced by its @id, so the two descriptions can never drift apart.
    mainEntity: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };
}

/**
 * FAQPage for the short-answer block on the About page. Only questions that are
 * answered in visible text are declared; no hidden markup, no invented Q&A.
 */
export function aboutFaqGraph(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": sitePage("/a-propos") + "#faq",
    inLanguage: "fr",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Breadcrumb trail for a sub page, so search results show the path. */
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: sitePage("/") },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: sitePage(item.path),
      })),
    ],
  };
}

/**
 * ItemList for the projects catalogue. Only documented projects carry a link:
 * referencing a URL that does not exist would be a promise the site cannot keep.
 */
export function projectsItemList(
  items: { title: string; description: string; path?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projets de Rosaire Kakpo",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      ...(item.path ? { url: sitePage(item.path) } : { description: item.description }),
    })),
  };
}
