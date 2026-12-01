/**
 * Regenerates `data/techStack.ts` from the `simple-icons` package.
 *
 * The icons are official brand marks (a real logo, not an invented one), but the
 * whole package is 5 MB of paths: importing it at runtime would ship that to the
 * browser for 16 glyphs. So the paths are extracted once, here, and the data
 * module stays a plain TypeScript file with no dependency.
 *
 * Run: node scripts/build-tech-stack.mjs
 */
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const simpleIcons = require("simple-icons");

/**
 * key → { icon: simple-icons export, group }
 *
 * Every entry below is justified by `data/services.ts` (skillGroups): nothing is
 * added to this list that Rosaire does not already claim on /competences.
 */
const GROUPS = [
  {
    id: "frontend",
    items: [
      ["html", "siHtml5", "HTML"],
      ["css", "siCss", "CSS"],
      ["javascript", "siJavascript", "JavaScript"],
      ["typescript", "siTypescript", "TypeScript"],
      ["react", "siReact", "React"],
      ["next", "siNextdotjs", "Next.js"],
      ["tailwind", "siTailwindcss", "Tailwind CSS"],
    ],
  },
  {
    id: "creative",
    items: [
      ["figma", "siFigma", "Figma"],
      ["gsap", "siGreensock", "GSAP"],
      ["anime", "siAnimedotjs", "anime.js"],
      ["three", "siThreedotjs", "Three.js"],
      ["framer", "siFramer", "Framer Motion"],
    ],
  },
  {
    id: "data",
    items: [
      ["firebase", "siFirebase", "Firebase"],
      ["supabase", "siSupabase", "Supabase"],
      // REST is not a brand: it has no official mark, so it gets no invented
      // one. It is listed by name in the family, as a text row.
      ["rest", null, "REST APIs"],
    ],
  },
  {
    id: "tools",
    items: [
      ["git", "siGit", "Git"],
      ["github", "siGithub", "GitHub"],
      ["vercel", "siVercel", "Vercel"],
    ],
  },
];

const rows = [];
for (const group of GROUPS) {
  for (const [key, icon, name] of group.items) {
    // `icon: null` is a deliberate "no official mark exists" entry.
    const found = icon ? simpleIcons[icon] : null;
    if (icon && !found) throw new Error(`simple-icons has no ${icon} (${name})`);
    rows.push({
      key,
      name,
      group: group.id,
      hex: found ? `#${found.hex}` : null,
      path: found ? found.path : null,
    });
  }
}

const body = rows
  .map(
    (row) => `  {
    key: "${row.key}",
    name: "${row.name}",
    group: "${row.group}",
    hex: ${row.hex ? `"${row.hex}"` : "null"},
    path: ${row.path ? `\n      "${row.path}"` : "null"},
  },`,
  )
  .join("\n");

const file = `/**
 * Tech marks for the homepage competencies section and /competences.
 *
 * GENERATED FILE — do not edit by hand. Run \`node scripts/build-tech-stack.mjs\`
 * after changing the group list. Paths come from the official \`simple-icons\`
 * artwork (CC0), so every logo is the real brand mark at its real colour.
 *
 * Honesty rule: this list is a subset of \`skillGroups\` in data/services.ts.
 * Nothing appears here that the site does not already claim elsewhere.
 */

export type TechGroupId = "frontend" | "creative" | "data" | "tools";

export type Tech = {
  key: string;
  /** The product name, exactly as the brand writes it. */
  name: string;
  group: TechGroupId;
  /**
   * Official brand colour, used on hover only.
   * null when the product has no official mark (REST APIs).
   */
  hex: string | null;
  /** 24×24 path data, or null for a text-only entry. */
  path: string | null;
};

export const techStack: Tech[] = [
${body}
];

export const techByGroup = (group: TechGroupId) => techStack.filter((tech) => tech.group === group);
`;

writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "data", "techStack.ts"), file);
console.log(`data/techStack.ts written — ${rows.length} marks`);
