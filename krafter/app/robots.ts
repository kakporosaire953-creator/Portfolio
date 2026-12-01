import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Required so `output: "export"` can prerender this route (static export build).
export const dynamic = "force-static";

/**
 * Crawl policy.
 *
 * Everything public is crawlable, including /_next: Google, Bing and every AI
 * crawler need the CSS and JS chunks to render the page. The API folder is the
 * only thing closed, because it holds no public content.
 *
 * Search crawlers (Googlebot, Bingbot) and AI *search* crawlers are named on
 * purpose. OAI-SearchBot indexes pages for ChatGPT Search results and links
 * back to the source; that is the behaviour wanted here. GPTBot is training
 * crawl, a different purpose, and is allowed too because this site has no
 * private content to protect. `*` already allows them; naming them documents
 * the intent for whoever reads the file next.
 */
const SEARCH_AND_AI_CRAWLERS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "DuckDuckBot",
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...SEARCH_AND_AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
