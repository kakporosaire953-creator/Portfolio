"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { TypographyMorph } from "@/components/motion/TypographyMorph";

export function PageHead({
  index,
  kicker,
  title,
  lede,
  meta,
  morph,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  lede: string;
  meta?: { label: string; value: string }[];
  /** Optional word sequence that re-sets itself under the title on scroll. */
  morph?: readonly string[];
}) {
  const { t } = useLocale();

  return (
    <header className="page-head">
      <div className="shell">
        <div className="page-head__top">
          <span className="section-index meta">
            {index} / {kicker}
          </span>
          <span className="meta">{t.common.signatureShort}</span>
        </div>

        <SplitHeading as="h1" className="page-head__title" immediate stagger={0.05}>
          {title}
        </SplitHeading>

        {morph && morph.length > 1 ? (
          <TypographyMorph
            as="p"
            sequence={morph}
            className="morph--page page-head__morph"
            step={0.5}
            label={morph.join(" \u2192 ")}
          />
        ) : null}

        <div className="page-head__bottom">
          <p className="lede page-head__lede">{lede}</p>
          {meta && meta.length > 0 ? (
            <dl className="page-head__meta">
              {meta.map((item) => (
                <div className="page-head__meta-item" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </header>
  );
}
