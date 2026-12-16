import type { Localized } from "./projects";

/** Editorial framing of the four existing offers, not additional capabilities. */
export const serviceDetails: Record<
  string,
  {
    slug: string;
    problem: Localized;
    benefit: Localized;
    start: Localized[];
    technologies: string[];
    projects: string[];
    deliverablesEn: string[];
  }
> = {
  frontend: {
    slug: "frontend-development",
    problem: {
      fr: "Une maquette ne suffit pas : les écrans doivent rester cohérents sur mobile, au clavier et dans les états de chargement ou d’erreur.",
      en: "A mockup is not enough: screens must remain consistent on mobile, with a keyboard and in loading or error states.",
    },
    benefit: {
      fr: "Une interface responsive et une base de composants lisible, que l’on peut faire évoluer sans reconstruire chaque écran.",
      en: "A responsive interface and a readable component foundation that can evolve without rebuilding every screen.",
    },
    start: [
      {
        fr: "Les objectifs du site et les parcours prioritaires.",
        en: "The site's goals and priority user journeys.",
      },
      {
        fr: "Les maquettes disponibles, les contenus et les accès nécessaires à l’intégration.",
        en: "Available designs, content and the access needed for integration.",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "CSS", "GSAP"],
    projects: ["campusly", "portfolio-synnova"],
    deliverablesEn: ["Source code", "Launch documentation", "Production build"],
  },
  uiux: {
    slug: "ui-ux-design",
    problem: {
      fr: "Lorsque le parcours est difficile à comprendre, ajouter des effets ne résout pas le problème. Il faut d’abord clarifier l’information et les actions.",
      en: "When a journey is hard to understand, adding effects does not solve it. Information and actions need to be clarified first.",
    },
    benefit: {
      fr: "Des décisions d’interface explicites, un langage visuel cohérent et un prototype à discuter avant l’intégration.",
      en: "Explicit interface decisions, a consistent visual language and a prototype to discuss before implementation.",
    },
    start: [
      {
        fr: "Le public visé, les usages et les difficultés du parcours actuel.",
        en: "The intended audience, usage and pain points in the current journey.",
      },
      {
        fr: "L’identité existante, les contenus et les contraintes du produit.",
        en: "The existing identity, content and product constraints.",
      },
    ],
    technologies: ["Figma", "Design systems", "Wireframes", "Prototypage"],
    projects: ["skillbridge", "blue-inova"],
    deliverablesEn: [
      "Wireframes",
      "Desktop & mobile designs",
      "Design system",
      "Prototype",
    ],
  },
  products: {
    slug: "digital-products",
    problem: {
      fr: "Un produit devient vite trop vaste. Le travail commence par choisir un périmètre réaliste et traiter les parcours essentiels, sans oublier les cas limites.",
      en: "A product can quickly become too broad. The work starts with a realistic scope and the essential journeys, including edge cases.",
    },
    benefit: {
      fr: "Un périmètre de MVP compris par tous, des écrans reliés par des parcours et une livraison documentée.",
      en: "A shared MVP scope, screens connected through user journeys and a documented handover.",
    },
    start: [
      {
        fr: "Le problème à résoudre, les utilisateurs et les fonctionnalités prioritaires.",
        en: "The problem to solve, users and priority features.",
      },
      {
        fr: "Les contraintes de données, d’intégration et de calendrier à discuter ensemble.",
        en: "Data, integration and schedule constraints to discuss together.",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "Supabase", "Firebase"],
    projects: ["skillbridge", "tontine-chain"],
    deliverablesEn: ["Written scope", "Designs", "Frontend", "Launch"],
  },
  ecommerce: {
    slug: "e-commerce",
    problem: {
      fr: "Une boutique doit permettre de comprendre l’offre, comparer les produits et avancer dans le tunnel sans perdre les informations importantes.",
      en: "A shop must help people understand the offer, compare products and move through checkout without losing important information.",
    },
    benefit: {
      fr: "Un catalogue lisible et un parcours d’achat cohérent. Les intégrations de paiement et les besoins de gestion sont cadrés avant développement.",
      en: "A readable catalogue and a consistent shopping journey. Payment integrations and management needs are scoped before development.",
    },
    start: [
      {
        fr: "Le catalogue, les visuels, les prix et les règles de livraison.",
        en: "The catalogue, imagery, prices and delivery rules.",
      },
      {
        fr: "Les moyens de paiement envisagés et les besoins de gestion du commerçant.",
        en: "Intended payment methods and the retailer's management needs.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    projects: ["apple-confidence"],
    deliverablesEn: [
      "Storefront",
      "Checkout flow",
      "Lightweight back office",
      "Documentation",
    ],
  },
};
