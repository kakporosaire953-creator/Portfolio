import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/pages/CaseStudyView";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { asset } from "@/lib/utils/asset";
import { PERSON_ID, SITE_URL, WEBSITE_ID, breadcrumb, pageMetadata, sitePage } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

/**
 * Only projects with a real case study get a route: a card without documentation
 * stays a card, it never opens an empty page.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => project.caseStudy).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseStudy) return { title: "Projet introuvable · THE KRAFTER", robots: { index: false } };

  const image =
    project.cover.kind === "image"
      ? {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt.fr,
        }
      : undefined;

  return pageMetadata({
    title: `${project.title} · étude de cas · THE KRAFTER`,
    description: project.summary.fr,
    path: `/projets/${project.slug}`,
    image,
    type: "article",
    keywords: [project.title, ...project.stack, "étude de cas", "design", "développement"],
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();

  const url = sitePage(`/projets/${project.slug}`);
  const image =
    project.cover.kind === "image" ? `${SITE_URL}${asset(project.cover.src)}` : `${SITE_URL}/og.jpg`;

  // A case study is a real, dated creative work: describe it as such.
  const work = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title} · ${project.tagline.fr}`,
    description: project.summary.fr,
    url,
    image,
    inLanguage: "fr",
    genre: "Étude de cas",
    author: {
      "@id": PERSON_ID,
      "@type": "Person",
      name: profile.fullName,
      url: SITE_URL,
    },
    ...(project.collaborative
      ? {
          contributor: { "@type": "Organization", name: "TeamKiller" },
        }
      : {}),
    ...(project.stack.length ? { keywords: project.stack.join(", ") } : {}),
    ...(project.links.live ? { sameAs: project.links.live } : {}),
    isPartOf: { "@id": WEBSITE_ID },
  };

  return (
    <>
      <JsonLd data={work} />
      <JsonLd data={breadcrumb([
        { name: "Projets", path: "/projets" },
        { name: project.title, path: `/projets/${project.slug}` },
      ])} />
      <CaseStudyView project={project} />
    </>
  );
}
