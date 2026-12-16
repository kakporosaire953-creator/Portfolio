"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Localized } from "@/data/projects";

export function EditorialNavigation({
  items,
}: {
  items: { id: string; label: Localized }[];
}) {
  const { locale } = useLocale();
  return (
    <nav
      className="editorial-jump shell"
      aria-label={locale === "fr" ? "Dans cette page" : "On this page"}
    >
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`}>
          {item.label[locale]}
        </a>
      ))}
    </nav>
  );
}

export function FAQSection({
  items,
  title,
  id = "questions",
}: {
  items: { q: string; a: string }[];
  title: string;
  id?: string;
}) {
  return (
    <section
      className="shell editorial-section"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="editorial-split">
        <h2 className="title-2" id={`${id}-title`}>
          {title}
        </h2>
        <div className="editorial-faq">
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
