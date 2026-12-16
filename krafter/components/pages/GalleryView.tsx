"use client";

import { InteriorPageLayout } from "@/components/layout/InteriorPageLayout";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PageHead } from "@/components/layout/PageHead";
import { ContactBand } from "@/components/sections/ContactBand";
import { ArrowRight } from "@/components/navigation/Glyphs";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

const FILTERS: {
  key: GalleryCategory | "all";
  label: { fr: string; en: string };
}[] = [
  { key: "all", label: { fr: "Tout", en: "All" } },
  { key: "portrait", label: galleryCategories.portrait },
  { key: "terrain", label: galleryCategories.terrain },
  { key: "design", label: galleryCategories.design },
];

/** One image, as a picture element: WebP only, two honest sizes. */
function srcSet(file: string) {
  return `/galerie/${file}-800.webp 800w, /galerie/${file}-1600.webp 1600w`;
}

function arrowKeyNav(event: React.KeyboardEvent, index: number, total: number) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const delta = event.key === "ArrowRight" ? 1 : -1;
  const next = (index + delta + total) % total;
  document.getElementById(`galerie-${next}`)?.focus();
}

/**
 * The public gallery.
 *
 * Nothing here is motion-critical: the pictures are the content, so they are
 * plain `<img>` elements with real dimensions (no layout shift), lazy beyond the
 * first row, and a caption that is always visible rather than revealed. The
 * viewer is a native `<dialog>` so focus trapping, Escape and the top layer come
 * from the platform instead of from us.
 */
export function GalleryView() {
  const { t, locale } = useLocale();
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  const open = (item: GalleryItem, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setOpenIndex(galleryItems.findIndex((entry) => entry.slug === item.slug));
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [openIndex]);

  // Arrow keys move between pictures while the viewer is open.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      setOpenIndex((current) =>
        current === null
          ? null
          : (current + delta + galleryItems.length) % galleryItems.length,
      );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  const active = openIndex === null ? null : galleryItems[openIndex];

  return (
    <InteriorPageLayout kind="gallery">
      <PageHead
        index={t.gallery.index}
        kicker={t.gallery.kicker}
        title={
          <>
            {t.gallery.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{t.gallery.title.split(" ").slice(-1)}</em>
          </>
        }
        lede={t.gallery.intro}
        meta={[
          { label: t.gallery.countLabel, value: `${galleryItems.length}` },
          { label: t.gallery.kicker, value: "WebP · 1600 px" },
        ]}
        morph={t.gallery.morph}
      />

      <section className="section-tight">
        <div className="shell">
          <div
            className="gallery-filter"
            role="group"
            aria-label={t.gallery.filterLabel}
          >
            {FILTERS.map((entry) => (
              <button
                key={entry.key}
                type="button"
                className="gallery-filter__btn"
                aria-pressed={filter === entry.key}
                onClick={() => setFilter(entry.key)}
              >
                {entry.label[locale]}
                <span className="gallery-filter__count">
                  {entry.key === "all"
                    ? galleryItems.length
                    : galleryItems.filter((item) => item.category === entry.key)
                        .length}
                </span>
              </button>
            ))}
          </div>

          <ul className="gallery-grid">
            {visible.map((item, index) => (
              <li
                key={item.slug}
                className={`gallery-card gallery-card--${item.category}`}
              >
                <button
                  type="button"
                  className="gallery-card__btn"
                  id={`galerie-${index}`}
                  onClick={(event) => open(item, event.currentTarget)}
                  onKeyDown={(event) =>
                    arrowKeyNav(event, index, visible.length)
                  }
                >
                  <span className="gallery-card__frame">
                    <img
                      src={`/galerie/${item.file}-800.webp`}
                      srcSet={srcSet(item.file)}
                      sizes={
                        index === 0
                          ? "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 66vw"
                          : "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      }
                      width={item.width}
                      height={item.height}
                      alt={item.alt[locale]}
                      loading={index < 6 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={index < 3 ? "high" : "auto"}
                    />
                  </span>
                  <span className="gallery-card__meta">
                    <span className="gallery-card__title">
                      {item.title[locale]}
                    </span>
                    <span className="gallery-card__tag meta">
                      {galleryCategories[item.category][locale]}
                    </span>
                  </span>
                  <span className="sr-only">{t.gallery.openLabel}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className="gallery-note meta">{t.gallery.note}</p>
        </div>
      </section>

      <ContactBand />

      <dialog
        ref={dialogRef}
        className="gallery-viewer"
        aria-label={active ? active.title[locale] : t.gallery.kicker}
        onClose={close}
        onCancel={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {active && (
          <div className="gallery-viewer__inner">
            <button
              type="button"
              className="gallery-viewer__close"
              onClick={close}
              aria-label={t.gallery.closeLabel}
            >
              ✕
            </button>
            <figure className="gallery-viewer__figure">
              <img
                src={`/galerie/${active.file}-1600.webp`}
                width={active.width}
                height={active.height}
                alt={active.alt[locale]}
                decoding="async"
              />
              <figcaption className="gallery-viewer__caption">
                <strong>{active.title[locale]}</strong>
                <span>{active.caption[locale]}</span>
                <span className="meta">
                  {galleryCategories[active.category][locale]} · {active.people}
                </span>
              </figcaption>
            </figure>
            <div className="gallery-viewer__nav">
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((c) =>
                    c === null
                      ? null
                      : (c - 1 + galleryItems.length) % galleryItems.length,
                  )
                }
              >
                <ArrowRight size={13} /> <span>{t.gallery.prevLabel}</span>
              </button>
              <span className="meta">
                {(openIndex ?? 0) + 1} / {galleryItems.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((c) =>
                    c === null ? null : (c + 1) % galleryItems.length,
                  )
                }
              >
                <span>{t.gallery.nextLabel}</span> <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </InteriorPageLayout>
  );
}
