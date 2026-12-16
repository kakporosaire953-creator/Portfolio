"use client";

import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";

import Link from "next/link";
import { serviceDetails } from "@/data/serviceDetails";
import {
  FAQSection,
  EditorialNavigation,
} from "@/components/layout/EditorialNavigation";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PageHead } from "@/components/layout/PageHead";
import { SectionHead } from "@/components/sections/SectionHead";
import { ContactBand } from "@/components/sections/ContactBand";
import { services, processSteps } from "@/data/services";

export function ServicesView() {
  const { t, locale } = useLocale();

  return (
    <InteriorPageLayout kind="services">
      <PageHead
        index="03"
        kicker={t.services.kicker}
        title={
          <>
            {t.services.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{t.services.title.split(" ").slice(-1)}</em>
          </>
        }
        lede={t.services.intro}
        meta={[
          { label: "01", value: t.services.listTitle },
          { label: "02", value: t.services.processTitle },
          { label: "03", value: t.services.faqTitle },
        ]}
        morph={t.services.morph}
      />

      <EditorialNavigation
        items={services.map((service) => ({
          id: service.id,
          label: service.title,
        }))}
      />
      <section className="section-tight">
        <div className="shell">
          <SectionHead index="01" kicker={t.services.kicker}>
            <h2 className="title-2">{t.services.listTitle}</h2>
          </SectionHead>

          <div className="service-blocks" data-reveal-stagger>
            {services.map((service) => (
              <article
                className="service-block"
                id={service.id}
                key={service.id}
                data-reveal-item
              >
                <span className="service-block__index" aria-hidden="true">
                  {service.index}
                </span>
                <div className="service-block__head">
                  <h3 className="service-block__title">
                    {service.title[locale]}
                  </h3>
                  <p className="service-block__tagline">
                    {service.tagline[locale]}
                  </p>
                  <Link
                    className="service-detail-link"
                    href={`/services/${serviceDetails[service.id].slug}/`}
                  >
                    {locale === "fr"
                      ? "Explorer la prestation"
                      : "Explore the service"}{" "}
                    ↗
                  </Link>
                  <div className="service-block__deliverables">
                    {(locale === "en"
                      ? serviceDetails[service.id].deliverablesEn
                      : service.deliverables
                    ).map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="service-block__body">
                  <p className="service-block__summary">
                    {service.summary[locale]}
                  </p>
                  <p className="body-sm">
                    {serviceDetails[service.id].problem[locale]}
                  </p>

                  <div>
                    <span className="meta">{t.services.includesLabel}</span>
                    <div
                      className="service-block__includes"
                      style={{ marginTop: "0.6rem" }}
                    >
                      {service.includes.map((item) => (
                        <span
                          className="service-block__include"
                          key={item[locale]}
                        >
                          {item[locale]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="service-block__audience">
                    <span>{t.services.forWhomLabel}</span>
                    <span>{service.audience[locale]}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <SectionHead
            index="02"
            kicker={t.services.processTitle}
            meta={<span className="meta">{t.services.processNote}</span>}
          >
            <h2 className="title-2">{t.home.process.title}</h2>
          </SectionHead>

          <ol className="process-grid" data-reveal-stagger>
            {processSteps.map((step) => (
              <li className="process-card" key={step.index} data-reveal-item>
                <span className="process-card__index" aria-hidden="true">
                  {step.index}
                </span>
                <div className="process-card__body">
                  <h3 className="process-card__title">{step.label[locale]}</h3>
                  <p className="process-card__text">{step.text[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FAQSection title={t.services.faqTitle} items={t.services.faq} />
      <ContactBand />
    </InteriorPageLayout>
  );
}
