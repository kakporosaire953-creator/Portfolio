import type { Metadata } from "next";
import { GalleryView } from "@/components/pages/GalleryView";
import { JsonLd } from "@/components/seo/JsonLd";
import { fr } from "@/data/translations";
import { galleryCategories, galleryItems, galleryLead } from "@/data/gallery";
import { SITE_URL, breadcrumb, pageMetadata, sitePage } from "@/lib/seo";

/**
 * The gallery is indexable on purpose — that is its whole reason for existing.
 *
 * Google Images reads `ImageObject` entries on the page itself; a folder of
 * unlinked files is never crawled. Each entry therefore carries its own URL, its
 * caption, its dimensions, the place it was taken and the person it shows, so a
 * search for the name can surface these photographs and not just the hero
 * portrait.
 */
export const metadata: Metadata = pageMetadata({
  title: fr.meta.gallery.title,
  description: fr.meta.gallery.description,
  path: "/galerie",
  image: {
    url: `/galerie/${galleryLead.file}-1600.webp`,
    width: galleryLead.width,
    height: galleryLead.height,
    alt: galleryLead.alt.fr,
  },
  keywords: [
    "Rosaire Kakpo",
    "THE KRAFTER",
    "portrait Rosaire Kakpo",
    "Rosaire Kakpo Cotonou",
    "Rosaire Kakpo Bénin",
    "développeur frontend Bénin",
    "designer UI/UX Cotonou",
    "photographie Bénin",
  ],
});

const crumbs = breadcrumb([{ name: "Galerie", path: "/galerie" }]);

/** `ImageGallery` + one `ImageObject` per photograph, linked to the Person. */
function galleryGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${sitePage("/galerie")}#gallery`,
    url: sitePage("/galerie"),
    name: fr.meta.gallery.title,
    description: fr.meta.gallery.description,
    inLanguage: ["fr", "en"],
    about: { "@id": `${SITE_URL}/#person` },
    numberOfItems: galleryItems.length,
    associatedMedia: galleryItems.map((item) => ({
      "@type": "ImageObject",
      "@id": `${sitePage("/galerie")}#${item.slug}`,
      contentUrl: `${SITE_URL}/galerie/${item.file}-1600.webp`,
      thumbnailUrl: `${SITE_URL}/galerie/${item.file}-800.webp`,
      url: `${sitePage("/galerie")}#${item.slug}`,
      name: item.title.fr,
      caption: item.caption.fr,
      description: item.alt.fr,
      width: { "@type": "QuantitativeValue", value: item.width, unitCode: "E37" },
      height: { "@type": "QuantitativeValue", value: item.height, unitCode: "E37" },
      encodingFormat: "image/webp",
      datePublished: `${item.date}-01`,
      keywords: [
        item.title.fr,
        item.title.en,
        galleryCategories[item.category].fr,
        item.people,
        "Rosaire Kakpo",
        "THE KRAFTER",
      ].join(", "),
      creditText: "Rosaire Kakpo — THE KRAFTER",
      creator: { "@id": `${SITE_URL}/#person` },
      copyrightHolder: { "@id": `${SITE_URL}/#person` },
      ...(item.place ? { contentLocation: { "@type": "Place", name: item.place } } : {}),
    })),
  };
}

export default function GaleriePage() {
  return (
    <>
      <JsonLd data={crumbs} />
      <JsonLd data={galleryGraph()} />
      <GalleryView />
    </>
  );
}
