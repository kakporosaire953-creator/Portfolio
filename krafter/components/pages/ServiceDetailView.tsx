"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";
import { PageHead } from "@/components/layout/PageHead";
import {
  EditorialNavigation,
  FAQSection,
} from "@/components/layout/EditorialNavigation";
import { ContactBand } from "@/components/sections/ContactBand";
import { services, processSteps } from "@/data/services";
import { serviceDetails } from "@/data/serviceDetails";
import { projects } from "@/data/projects";

export function ServiceDetailView({ id }: { id: string }) {
  const { t, locale } = useLocale();
  const service = services.find((item) => item.id === id)!;
  const detail = serviceDetails[id];
  const tr = (fr: string, en: string) => (locale === "fr" ? fr : en);
  const labels = {
    audience: tr("Pour qui, pour quoi", "Who it is for"),
    scope: tr("Périmètre & cas d’usage", "Scope & use cases"),
    start: tr("Pour démarrer", "Before we start"),
    process: tr("Une méthode partagée", "A shared method"),
    deliverables: tr("Livrables & bénéfices", "Deliverables & benefits"),
    related: tr("À voir dans les projets", "Related work"),
  };
  return (
    <InteriorPageLayout kind="service">
      <PageHead
        index={service.index}
        kicker={tr("Services / Détail", "Services / Detail")}
        title={service.title[locale]}
        lede={service.summary[locale]}
        meta={[
          { label: tr("Approche", "Approach"), value: service.tagline[locale] },
        ]}
      />
      <div className="shell service-detail__lead">
        <Link className="arrow-link" href="/services/">
          ← {t.services.listTitle}
        </Link>
      </div>
      <EditorialNavigation
        items={[
          { id: "scope", label: { fr: "Périmètre", en: "Scope" } },
          {
            id: "start",
            label: { fr: "Pour démarrer", en: "Before we start" },
          },
          { id: "process", label: { fr: "Processus", en: "Process" } },
          {
            id: "deliverables",
            label: { fr: "Livrables", en: "Deliverables" },
          },
          {
            id: "related",
            label: { fr: "Projets associés", en: "Related work" },
          },
        ]}
      />
      <section
        className="shell editorial-section"
        aria-labelledby="audience-title"
      >
        <div className="editorial-split">
          <h2 className="title-2" id="audience-title">
            {labels.audience}
          </h2>
          <div className="editorial-copy">
            <p className="lede">{service.audience[locale]}</p>
            <p>{detail.problem[locale]}</p>
          </div>
        </div>
      </section>
      <section
        className="shell editorial-section"
        id="scope"
        aria-labelledby="scope-title"
      >
        <div className="editorial-split">
          <h2 className="title-2" id="scope-title">
            {labels.scope}
          </h2>
          <div className="editorial-copy">
            <ul>
              {service.includes.map((item) => (
                <li key={item.fr}>{item[locale]}</li>
              ))}
            </ul>
            <p className="body-sm">
              {tr(
                "Le périmètre, les intégrations et les critères de livraison sont définis ensemble avant de démarrer.",
                "Scope, integrations and delivery criteria are agreed together before starting.",
              )}
            </p>
          </div>
        </div>
      </section>
      <section
        className="shell editorial-section"
        id="start"
        aria-labelledby="start-title"
      >
        <div className="editorial-split">
          <h2 className="title-2" id="start-title">
            {labels.start}
          </h2>
          <div className="editorial-copy">
            <ul>
              {detail.start.map((item) => (
                <li key={item.fr}>{item[locale]}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        className="shell editorial-section"
        id="process"
        aria-labelledby="process-title"
      >
        <h2 className="title-2" id="process-title">
          {labels.process}
        </h2>
        <ol className="process-grid">
          {processSteps.map((step) => (
            <li className="process-card" key={step.index}>
              <span className="process-card__index" aria-hidden="true">
                {step.index}
              </span>
              <div className="process-card__body">
                <h3 className="process-card__title">{step.label[locale]}</h3>
                <p>{step.text[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="shell editorial-section"
        id="deliverables"
        aria-labelledby="deliverables-title"
      >
        <div className="editorial-split">
          <div>
            <h2 className="title-2" id="deliverables-title">
              {labels.deliverables}
            </h2>
            <p className="body-sm">{detail.technologies.join(" · ")}</p>
          </div>
          <div className="editorial-copy">
            <p>{detail.benefit[locale]}</p>
            <ul>
              {(locale === "en"
                ? detail.deliverablesEn
                : service.deliverables
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        className="shell editorial-section"
        id="related"
        aria-labelledby="related-title"
      >
        <h2 className="title-2" id="related-title">
          {labels.related}
        </h2>
        <div className="article-list">
          {projects
            .filter((project) => detail.projects.includes(project.slug))
            .map((project) => (
              <article key={project.slug} className="article-list__item">
                <span className="meta">
                  {project.index} / {project.year}
                </span>
                <div className="article-list__copy">
                  <h3 className="title-3">
                    <Link href={`/projets/${project.slug}/`}>
                      {project.title} ↗
                    </Link>
                  </h3>
                  <p>{project.summary[locale]}</p>
                </div>
              </article>
            ))}
        </div>
      </section>
      <FAQSection title={t.services.faqTitle} items={t.services.faq} />
      <div className="shell editorial-section">
        <Link
          className="btn btn--orange"
          href={`/contact/?service=${service.id}`}
        >
          {tr("Discuter de ce service", "Discuss this service")} →
        </Link>
      </div>
      <ContactBand />
    </InteriorPageLayout>
  );
}
