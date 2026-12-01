import type { Locale } from "./translations";

/**
 * Everything Rosaire can prove about his studies, communities and hackathons
 * lives here, in one file, with both languages side by side.
 *
 * The rule for this file: nothing is inferred. Where a detail is unknown it is
 * simply absent, and the UI is built to look complete without it. No dates, no
 * awards and no rankings are invented, and Epitech appears only as the
 * immersive pool he took part in, never as his school.
 */

type Bilingual = { fr: string; en: string };

export type AcademicPath = {
  id: string;
  /** Institution name: official, identical in both languages. */
  institution: string;
  /** What he is doing there, stated exactly as confirmed. */
  programme: Bilingual;
  level: Bilingual;
};

/** Two academic paths, both currently in their second year. */
export const academicPaths: AcademicPath[] = [
  {
    id: "les-cours-sonou",
    institution: "Institut Universitaire Les Cours Sonou",
    programme: {
      fr: "Parcours universitaire",
      en: "University track",
    },
    level: { fr: "Deuxième année d’études", en: "Second year of studies" },
  },
  {
    id: "fllac",
    institution: "FLLAC",
    programme: {
      fr: "Études d’anglais",
      en: "English studies",
    },
    level: { fr: "Deuxième année d’anglais", en: "Second year of English" },
  },
];

export type CommunityResult = {
  /** Placement, as confirmed. Displayed as a numeral, never as a trophy. */
  place: "2" | "3";
  label: Bilingual;
  note: Bilingual;
};

export type Community = {
  id: string;
  name: string;
  /** Identifies the flagship community without demoting the others. */
  featured: boolean;
  role: Bilingual;
  summary: Bilingual;
  results: CommunityResult[];
};

/**
 * Memberships. The InnerBuild is the flagship: it is where two real placements
 * were earned. The other two are listed as memberships only, because that is
 * all that is confirmed.
 */
export const communities: Community[] = [
  {
    id: "innerbuild",
    name: "The InnerBuild",
    featured: true,
    role: { fr: "Membre", en: "Member" },
    summary: {
      fr: "La communauté où j’ai appris à livrer en équipe et en temps limité. Deux saisons, deux podiums.",
      en: "The community where I learned to ship as a team, on a clock. Two seasons, two podiums.",
    },
    results: [
      {
        place: "3",
        label: { fr: "Première saison", en: "First season" },
        note: { fr: "3e place", en: "3rd place" },
      },
      {
        place: "2",
        label: { fr: "Deuxième saison", en: "Second season" },
        note: { fr: "2e place", en: "2nd place" },
      },
    ],
  },
  {
    id: "excellence-team",
    name: "Excellence Team",
    featured: false,
    role: { fr: "Membre", en: "Member" },
    summary: {
      fr: "Un collectif tourné vers l’exigence et le progrès continu.",
      en: "A collective built around high standards and steady progress.",
    },
    results: [],
  },
  {
    id: "lynus-labo",
    name: "Lynus Labo",
    featured: false,
    role: { fr: "Membre", en: "Member" },
    summary: {
      fr: "Un laboratoire d’idées et de projets, entre veille et expérimentation.",
      en: "A lab for ideas and projects, between watch and experimentation.",
    },
    results: [],
  },
];

/** The three natures of experience are visually distinct on purpose. */
export type ExperienceKind = "competition" | "event" | "immersion";

export type Experience = {
  id: string;
  name: string;
  year?: string;
  kind: ExperienceKind;
  /** Placement only when one is officially confirmed. */
  placement?: Bilingual;
  detail: Bilingual;
};

export const experiences: Experience[] = [
  {
    id: "miabe",
    name: "MIABE Hackathon",
    kind: "competition",
    placement: {
      fr: "8e place en équipe",
      en: "8th place as a team",
    },
    detail: {
      fr: "Participation avec une équipe qui s’est classée 8e. Le résultat appartient à l’équipe, pas à une personne.",
      en: "Took part with a team that finished 8th. The result belongs to the team, not to one person.",
    },
  },
  {
    id: "arduino-days",
    name: "Arduino Days 2026",
    year: "2026",
    kind: "event",
    detail: {
      fr: "Participation à l’événement organisé à Sèmè City Open Park : matériel, capteurs et culture du prototype.",
      en: "Took part in the event held at Sèmè City Open Park: hardware, sensors and prototyping culture.",
    },
  },
  {
    id: "cursor-hackathon",
    name: "Cursor Hackathon 2026",
    year: "2026",
    kind: "competition",
    detail: {
      fr: "Participation au hackathon. Aucun classement individuel n’a été communiqué, donc aucun n’est affiché.",
      en: "Took part in the hackathon. No individual ranking was communicated, so none is displayed.",
    },
  },
  {
    id: "epitech-pool",
    name: "Piscine immersive Epitech 2026",
    year: "2026",
    kind: "immersion",
    detail: {
      fr: "Participation à l’expérience immersive organisée par Epitech. Une expérience intensive, pas une inscription universitaire.",
      en: "Took part in the immersive experience run by Epitech. An intensive experience, not a university enrolment.",
    },
  },
];

export const experienceKindLabels: Record<ExperienceKind, Bilingual> = {
  competition: { fr: "Compétition", en: "Competition" },
  event: { fr: "Événement", en: "Event" },
  immersion: { fr: "Immersion", en: "Immersion" },
};

export function placeLabel(place: "2" | "3", locale: Locale): string {
  return locale === "fr" ? `${place}e place` : `${place}${place === "3" ? "rd" : "nd"} place`;
}
