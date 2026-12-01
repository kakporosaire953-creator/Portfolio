"use client";

import { useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PageHead } from "@/components/layout/PageHead";
import { ProjectFlipLink } from "@/components/motion/ProjectFlipLink";
import { ProjectCover, projectCoverSrc } from "@/components/projects/ProjectCover";
import { ContactBand } from "@/components/sections/ContactBand";
import { ArrowRight } from "@/components/navigation/Glyphs";
import { catalogue, projects, type ProjectCategory } from "@/data/projects";

type Filter =
  | { group: "root"; id: "all" }
  | { group: "roles"; id: ProjectCategory; label: "design" | "development" | "designOnly" };

const FILTERS: Filter[] = [
  { group: "root", id: "all" },
  { group: "roles", id: "design-code", label: "design" },
  { group: "roles", id: "development", label: "development" },
  { group: "roles", id: "art-direction", label: "designOnly" },
];

export function ProjectsView() {
  const { t, locale } = useLocale();
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible = filter === "all" ? catalogue : catalogue.filter((project) => project.category === filter);

  // Only offer filters that can actually return something: a dead filter is a
  // dead button. Derived from the published set, never hard-coded.
  const availableFilters = FILTERS.filter(
    (item) => item.group === "root" || catalogue.some((project) => project.category === item.id),
  );

  return (
    <>
      <PageHead
        index="04"
        kicker={t.projects.kicker}
        title={
          <>
            {t.projects.title}
            <em>.</em>
          </>
        }
        lede={t.projects.intro}
        meta={[
          { label: t.projects.kicker, value: `${catalogue.length}` },
          { label: t.projects.caseStudy.year, value: "2024 / 2026" },
          { label: t.contact.locationLabel, value: "Cotonou, Bénin" },
        ]}
      />

      <div className="shell">
        <div className="projects-toolbar">
          <div className="projects-filters" role="group" aria-label={t.projects.filterLabel}>
            {availableFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className="projects-filter"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.group === "root" ? t.projects.all : t.projects.roles[item.label]}
              </button>
            ))}
          </div>
          <span className="projects-count">
            {String(visible.length).padStart(2, "0")} / {String(catalogue.length).padStart(2, "0")}
          </span>
        </div>

        <div className="projects-grid" data-reveal-stagger>
          {visible.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              title={project.title}
              index={project.index}
              year={project.year}
              tagline={project.tagline[locale]}
              statusLabel={project.status ? t.projects.statuses[project.status] : null}
              stack={project.stack}
              hasCaseStudy={Boolean(project.caseStudy)}
              caseLabel={t.common.viewCase}
              documentingLabel={t.projects.statuses.documenting}
              cursorLabel={t.common.cursorView}
            />
          ))}
        </div>

      </div>

      <ContactBand />
    </>
  );
}

/**
 * One card. Projects with a real case study link to it; the others stay as
 * honest listing cards, so no card ever opens an empty page.
 */
function ProjectCard({
  project,
  title,
  index,
  year,
  tagline,
  statusLabel,
  stack,
  hasCaseStudy,
  caseLabel,
  documentingLabel,
  cursorLabel,
}: {
  project: (typeof catalogue)[number];
  title: string;
  index: string;
  year: string;
  tagline: string;
  statusLabel: string | null;
  stack: string[];
  hasCaseStudy: boolean;
  caseLabel: string;
  documentingLabel: string;
  cursorLabel: string;
}) {
  const cover = <ProjectCover project={project} />;

  return (
    <article className="project-card" data-portal-card>
      {hasCaseStudy ? (
        <ProjectFlipLink
          href={`/projets/${project.slug}`}
          slug={project.slug}
          imageSrc={projectCoverSrc(project)}
          className="project-card__cover"
          reveal
          ariaLabel={`${title} · ${caseLabel}`}
          cursorLabel={cursorLabel}
        >
          {cover}
          <span className="project-card__index">{index}</span>
          <span className="sr-only">{title}</span>
        </ProjectFlipLink>
      ) : (
        <div className="project-card__cover is-plate" data-portal-reveal>
          {cover}
          <span className="project-card__index">{index}</span>
          {(statusLabel ?? documentingLabel) && (
            <span className="project-card__status">{statusLabel ?? documentingLabel}</span>
          )}
        </div>
      )}

      <div>
        <div className="project-card__info">
          <h2 className="project-card__title">
            <span className="line-mask" data-portal-line>
              <span>{title}</span>
            </span>
          </h2>
          <span className="project-card__year" data-portal-meta>
            {year}
          </span>
        </div>
        <p className="project-card__tagline">{tagline}</p>
        <div className="project-card__foot">
          <div className="project-card__stack" data-portal-meta>
            {stack.slice(0, 4).map((tech) => (
              <span className="project-card__tech" key={tech}>
                {tech}
              </span>
            ))}
          </div>
          {hasCaseStudy ? (
            <span className="project-card__cta">
              {caseLabel}
              <ArrowRight size={12} />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
