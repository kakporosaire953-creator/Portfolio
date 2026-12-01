import type { Metadata } from "next";
import { ProjectsView } from "@/components/pages/ProjectsView";
import { JsonLd } from "@/components/seo/JsonLd";
import { fr } from "@/data/translations";
import { breadcrumb, pageMetadata, projectsItemList } from "@/lib/seo";
import { catalogue } from "@/data/projects";

export const metadata: Metadata = pageMetadata({
  title: fr.meta.projects.title,
  description: fr.meta.projects.description,
  path: "/projets",
});

const crumbs = breadcrumb([{ name: "Projets", path: "/projets" }]);

/**
 * The catalogue as an ItemList. Documented projects carry their canonical URL;
 * the others carry a description only, because they have no page to link to.
 */
const projectList = projectsItemList(
  catalogue.map((project) => ({
    title: project.title,
    description: project.tagline.fr,
    path: project.caseStudy ? `/projets/${project.slug}` : undefined,
  })),
);

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={projectList} />
      <ProjectsView />
    </>
  );
}
