import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { galleryItems } from "@/data/gallery";
import { SITE_UPDATED, SITE_URL, sitePage } from "@/lib/seo";

// Required so `output: "export"` can prerender this route (static export build).
export const dynamic = "force-static";

/**
 * Only canonical, indexable pages. The blog is deliberately absent: it holds no
 * article yet, so listing it would invite crawlers to a page with nothing to
 * read. It stays reachable from the navigation, and can be added back the day
 * the first article ships.
 */
const ROUTES: { path: string; priority: number; changeFrequency: "monthly" | "weekly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/a-propos", priority: 0.9, changeFrequency: "monthly" },
  { path: "/projets", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/competences", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/galerie", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // One honest date for the whole site, bumped by hand when content changes.
  const lastModified = new Date(`${SITE_UPDATED}T09:00:00Z`);
  // Exactly the canonical form every page declares.
  const url = (route: string) => sitePage(route);

  return [
    ...ROUTES.map((route) => ({
      url: url(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      url: url(`/projets/${project.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    // The gallery declares its images inline so Google Images gets a direct
    // path to every file, not just to the page that shows them.
    {
      url: url("/galerie"),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: galleryItems.map((item) => `${SITE_URL}/galerie/${item.file}-1600.webp`),
    },
  ];
}
