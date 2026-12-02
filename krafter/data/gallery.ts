/**
 * Public gallery of real photographs and real work.
 *
 * Why this file exists: Google Images indexes *pages*, not folders. A set of
 * pictures sitting unlinked in `public/` is invisible — nothing on the site ever
 * points at it, so a search for the name returns the portrait from the hero and
 * nothing else. This gallery is the page that gives the pictures a home: a real
 * caption, a real alt text, honest structured data, and an entry in the image
 * sitemap. It is linked from the footer, never from the main navigation, so the
 * site's editorial rhythm is untouched.
 *
 * Every file is a WebP derived from the original at full resolution — 1600px
 * for the record, 800px for the grid — and every caption describes what is
 * actually in the frame. No invented projects, no borrowed stock, no
 * placeholder: these are Rosaire Kakpo's own photographs and his own work.
 */

export type GalleryCategory = "portrait" | "terrain" | "design";

export type GalleryItem = {
  /** Stable id, used as the anchor a search engine can link to directly. */
  slug: string;
  /** File stem inside `public/galerie`, without the `-800` / `-1600` suffix. */
  file: string;
  title: { fr: string; en: string };
  caption: { fr: string; en: string };
  category: GalleryCategory;
  /** What the image shows, for `ImageObject.caption` and screen readers. */
  alt: { fr: string; en: string };
  width: number;
  height: number;
  /** Date the photograph was taken, ISO `YYYY-MM`. */
  date: string;
  /** Who is in the frame. Simple, honest, no invented roles. */
  people: string;
  place?: string;
};

export const galleryCategories: Record<GalleryCategory, { fr: string; en: string }> = {
  portrait: { fr: "Portrait", en: "Portrait" },
  terrain: { fr: "Terrain", en: "Fieldwork" },
  design: { fr: "Design", en: "Design" },
};

export const galleryItems: GalleryItem[] = [
  {
    slug: "portrait-costume-blanc-cercle-orange",
    file: "rosaire-kakpo-portrait-costume-blanc-cercle-orange",
    title: {
      fr: "Portrait, costume blanc sur cercle orange",
      en: "Portrait, white suit on orange circle",
    },
    caption: {
      fr: "Rosaire Kakpo en costume blanc, détouré sur un cercle orange. Le portrait de référence de THE KRAFTER.",
      en: "Rosaire Kakpo in a white suit, cut out on an orange circle. THE KRAFTER's reference portrait.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo, lunettes fines, costume blanc et chemise noire, debout devant un grand cercle orange.",
      en: "Rosaire Kakpo, thin glasses, white suit and black shirt, standing in front of a large orange circle.",
    },
    width: 1200,
    height: 1600,
    date: "2026-09",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-studio-costume",
    file: "rosaire-kakpo-portrait-studio-costume",
    title: {
      fr: "Portrait studio, costume et portable",
      en: "Studio portrait, suit and laptop",
    },
    caption: {
      fr: "Portrait de studio : costume rayé, portable sur les genoux, parapluie de lumière en fond. Prise de vue pour la communication de THE KRAFTER.",
      en: "Studio portrait: pinstripe suit, laptop on the knee, lighting umbrella behind. Shot for THE KRAFTER's communication.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo assis dans un fauteuil, costume rayé, portable sur les genoux, grand parapluie de studio et sacs en cuir autour de lui.",
      en: "Rosaire Kakpo sitting in an armchair, pinstripe suit, laptop on his knee, large studio umbrella and leather bags around him.",
    },
    width: 1254,
    height: 1254,
    date: "2026-09",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-noir-blanc-costume",
    file: "rosaire-kakpo-portrait-noir-blanc-costume",
    title: {
      fr: "Portrait noir et blanc, costume clair",
      en: "Black and white portrait, light suit",
    },
    caption: {
      fr: "Noir et blanc contrasté, costume clair sur chemise sombre. Le portrait qui accompagne les pages de présentation.",
      en: "High-contrast black and white, light suit over a dark shirt. The portrait used across the introduction pages.",
    },
    category: "portrait",
    alt: {
      fr: "Portrait en noir et blanc de Rosaire Kakpo, costume clair, chemise noire, main à la boutonnière.",
      en: "Black and white portrait of Rosaire Kakpo in a light suit and black shirt, hand at the button.",
    },
    width: 1254,
    height: 1254,
    date: "2026-09",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-chemise-blanche",
    file: "rosaire-kakpo-portrait-chemise-blanche",
    title: {
      fr: "Portrait, chemise blanche devant le bâtiment",
      en: "Portrait, white shirt outside the building",
    },
    caption: {
      fr: "Debout devant les faïences du campus, signature THE KRAFTER en bas du cadre.",
      en: "Standing in front of the campus tiling, THE KRAFTER signature at the bottom of the frame.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo debout, chemise blanche et pantalon noir, devant un bâtiment couvert de carreaux beiges.",
      en: "Rosaire Kakpo standing in a white shirt and black trousers in front of a building clad in beige tiles.",
    },
    width: 1022,
    height: 1280,
    date: "2026-07",
    people: "Rosaire Kakpo",
    place: "Cotonou, Bénin",
  },
  {
    slug: "portrait-noir-blanc",
    file: "rosaire-kakpo-portrait-noir-blanc",
    title: {
      fr: "Portrait noir et blanc, lunettes",
      en: "Black and white portrait, glasses",
    },
    caption: {
      fr: "Portrait serré en noir et blanc, lunettes et chemise à motifs. Une image de visage, pas de mise en scène.",
      en: "Tight black and white portrait, glasses and a patterned shirt. A face, not a set-up.",
    },
    category: "portrait",
    alt: {
      fr: "Portrait en noir et blanc de Rosaire Kakpo, lunettes à monture épaisse, main posée sous le menton.",
      en: "Black and white portrait of Rosaire Kakpo, thick-framed glasses, hand resting under his chin.",
    },
    width: 816,
    height: 1232,
    date: "2026-06",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-sweat-orange",
    file: "rosaire-kakpo-portrait-sweat-orange",
    title: {
      fr: "Portrait, sweat orange tie-dye",
      en: "Portrait, orange tie-dye hoodie",
    },
    caption: {
      fr: "Sweat orange et vert, montant à la seconde. L'orange de la marque, porté.",
      en: "Orange and green hoodie, watch on the wrist. The brand's orange, worn.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo assis, sweat à capuche orange et vert tie-dye, lunettes fines et montre dorée.",
      en: "Rosaire Kakpo sitting in an orange and green tie-dye hoodie, thin glasses and a gold watch.",
    },
    width: 720,
    height: 1280,
    date: "2026-06",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-lunettes-soleil",
    file: "rosaire-kakpo-portrait-lunettes-soleil",
    title: {
      fr: "Portrait, lunettes de soleil",
      en: "Portrait, sunglasses",
    },
    caption: {
      fr: "Polo blanc, lunettes de soleil, devant une composition de cuillères et d'épices.",
      en: "White polo, sunglasses, in front of a composition of spoons and spices.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo debout, polo blanc à liseré, lunettes de soleil, devant une œuvre encadrée de cuillères et d'épices.",
      en: "Rosaire Kakpo standing in a white trimmed polo and sunglasses, in front of a framed artwork of spoons and spices.",
    },
    width: 720,
    height: 936,
    date: "2026-11",
    people: "Rosaire Kakpo",
  },
  {
    slug: "portrait-typo-loading",
    file: "rosaire-kakpo-portrait-typo-loading",
    title: {
      fr: "Portrait et typographie, étude de chargement",
      en: "Portrait and typography, loading study",
    },
    caption: {
      fr: "Étude graphique : portrait derrière un rideau de lignes, barre de chargement en surimpression. Un exercice de style, pas une capture du site.",
      en: "Graphic study: portrait behind a curtain of lines, loading bar overlaid. A style exercise, not a screenshot of the site.",
    },
    category: "design",
    alt: {
      fr: "Composition graphique beige : portrait flouté derrière des lignes verticales, texte « Loading… » et barre de progression.",
      en: "Beige graphic composition: blurred portrait behind vertical lines, “Loading…” text and a progress bar.",
    },
    width: 735,
    height: 980,
    date: "2026-06",
    people: "Rosaire Kakpo",
  },
  {
    slug: "25-ans-selfie",
    file: "rosaire-kakpo-25-ans-selfie",
    title: {
      fr: "25 ans, t-shirt de promotion",
      en: "25 years, class t-shirt",
    },
    caption: {
      fr: "Selfie au miroir avec le t-shirt des 25 ans de la promotion. Un souvenir de classe, pas une campagne.",
      en: "Mirror selfie in the class's 25th anniversary t-shirt. A class memory, not a campaign.",
    },
    category: "portrait",
    alt: {
      fr: "Selfie au miroir : Rosaire Kakpo en t-shirt blanc frappé du logo des 25 ans, deux camarades en reflet.",
      en: "Mirror selfie: Rosaire Kakpo in a white t-shirt with the 25th anniversary logo, two classmates reflected.",
    },
    width: 960,
    height: 1280,
    date: "2026-07",
    people: "Rosaire Kakpo",
  },
  {
    slug: "etudiant-cotonou",
    file: "rosaire-kakpo-etudiant-cotonou",
    title: {
      fr: "En cours, Cotonou",
      en: "In class, Cotonou",
    },
    caption: {
      fr: "En salle de cours, sweat brun et chemise bleue. La vie d'étudiant, en marge du travail de design.",
      en: "In the classroom, brown sweatshirt and blue shirt. Student life, outside the design work.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo en salle de cours, sweat brun et chemise bleue, lunettes noires, souriant à l'objectif.",
      en: "Rosaire Kakpo in a classroom, brown sweatshirt and blue shirt, black glasses, smiling at the camera.",
    },
    width: 853,
    height: 1280,
    date: "2026-06",
    people: "Rosaire Kakpo",
    place: "Cotonou, Bénin",
  },
  {
    slug: "conference-etudiants",
    file: "rosaire-kakpo-conference-etudiants",
    title: {
      fr: "Conférence devant des étudiants",
      en: "Talk in front of students",
    },
    caption: {
      fr: "Salle pleine pour une session sur l'intelligence artificielle. Le public, l'écran, le tableau blanc.",
      en: "A full room for a session on artificial intelligence. The audience, the screen, the whiteboard.",
    },
    category: "terrain",
    alt: {
      fr: "Étudiants assis dans une salle, l'un en chemise verte devant un portable, un écran projetant une présentation sur l'intelligence artificielle.",
      en: "Students sitting in a room, one in a green shirt at a laptop, a screen showing a presentation on artificial intelligence.",
    },
    width: 1600,
    height: 1066,
    date: "2026-12",
    people: "Étudiants et intervenants",
    place: "Cotonou, Bénin",
  },
  {
    slug: "presentation-machine-learning",
    file: "rosaire-kakpo-presentation-machine-learning",
    title: {
      fr: "Présentation machine learning au tableau",
      en: "Machine learning whiteboard session",
    },
    caption: {
      fr: "Un intervenant dessine l'architecture d'un modèle d'IA au tableau devant la salle.",
      en: "A speaker sketches the architecture of an AI model on the whiteboard in front of the room.",
    },
    category: "terrain",
    alt: {
      fr: "Un intervenant de dos écrit un schéma de couches d'IA au tableau blanc, la salle assise face à lui.",
      en: "A speaker seen from behind writing a diagram of AI layers on a whiteboard, the audience seated facing him.",
    },
    width: 720,
    height: 518,
    date: "2026-10",
    people: "Étudiants et intervenants",
    place: "Cotonou, Bénin",
  },
  {
    slug: "arduino-days-2026-equipe",
    file: "rosaire-kakpo-arduino-days-2026-equipe",
    title: {
      fr: "Arduino Days 2026, l'équipe",
      en: "Arduino Days 2026, the team",
    },
    caption: {
      fr: "L'équipe devant le stand African Tech, trophée en main, aux Arduino Days 2026.",
      en: "The team at the African Tech stand, trophy in hand, at Arduino Days 2026.",
    },
    category: "terrain",
    alt: {
      fr: "Cinq membres d'équipe devant une bannière Arduino Days 2026, l'un en boubou vert tient un trophée, un autre un portable sur le stand African Tech.",
      en: "Five team members in front of an Arduino Days 2026 banner, one in a green boubou holding a trophy, another with a laptop at the African Tech stand.",
    },
    width: 1280,
    height: 853,
    date: "2026-06",
    people: "Équipe African Tech",
    place: "Cotonou, Bénin",
  },
  {
    slug: "arduino-days-2026-discours",
    file: "rosaire-kakpo-arduino-days-2026-discours",
    title: {
      fr: "Arduino Days 2026, la prise de parole",
      en: "Arduino Days 2026, taking the mic",
    },
    caption: {
      fr: "Micro en main devant le stand : présentation du projet d'équipe.",
      en: "Microphone in hand at the stand: presenting the team's project.",
    },
    category: "terrain",
    alt: {
      fr: "Un étudiant en veste grise parle au micro devant le stand African Tech, trois coéquipiers à ses côtés.",
      en: "A student in a grey jacket speaks into a microphone in front of the African Tech stand, three teammates beside him.",
    },
    width: 1280,
    height: 853,
    date: "2026-06",
    people: "Équipe African Tech",
    place: "Cotonou, Bénin",
  },
  {
    slug: "arduino-code-portable",
    file: "rosaire-kakpo-arduino-code-portable",
    title: {
      fr: "Composants Arduino sur table",
      en: "Arduino components on the table",
    },
    caption: {
      fr: "Carte, capteurs et câbles branchés sur un portable : la partie matérielle du projet.",
      en: "Board, sensors and cables hooked to a laptop: the hardware half of the project.",
    },
    category: "terrain",
    alt: {
      fr: "Mains sur un clavier de portable, une carte Arduino, un capteur et des câbles posés sur une table jaune.",
      en: "Hands on a laptop keyboard, an Arduino board, a sensor and cables on a yellow table.",
    },
    width: 1080,
    height: 720,
    date: "2026-07",
    people: "Rosaire Kakpo",
    place: "Cotonou, Bénin",
  },
  {
    slug: "equipe-tableau-blanc",
    file: "rosaire-kakpo-equipe-tableau-blanc",
    title: {
      fr: "Trois étudiants devant le tableau",
      en: "Three students at the whiteboard",
    },
    caption: {
      fr: "Photo de groupe improvisée après une session, devant le tableau blanc.",
      en: "An improvised group photo after a session, in front of the whiteboard.",
    },
    category: "terrain",
    alt: {
      fr: "Trois étudiants posant devant un tableau blanc couvert d'écriture, l'un en chemise verte à motifs.",
      en: "Three students posing in front of a whiteboard covered in writing, one in a patterned green shirt.",
    },
    width: 1600,
    height: 1066,
    date: "2026-09",
    people: "Étudiants",
    place: "Cotonou, Bénin",
  },
  {
    slug: "groupe-equipe-projet",
    file: "rosaire-kakpo-groupe-equipe-projet",
    title: {
      fr: "Groupe de travail",
      en: "Working group",
    },
    caption: {
      fr: "Quatre visages autour du tableau, juste avant une soutenance.",
      en: "Four faces around the whiteboard, just before a defence.",
    },
    category: "terrain",
    alt: {
      fr: "Quatre personnes posant devant un tableau blanc, dont une en robe verte à motifs et une en haut rouge.",
      en: "Four people posing in front of a whiteboard, one in a patterned green dress and one in a red top.",
    },
    width: 1600,
    height: 1066,
    date: "2026-12",
    people: "Étudiants",
    place: "Cotonou, Bénin",
  },
  {
    slug: "defile-mode-cotonou",
    file: "rosaire-kakpo-defile-mode-cotonou",
    title: {
      fr: "Défilé, La Nuit des Distingués",
      en: "Runway, La Nuit des Distingués",
    },
    caption: {
      fr: "Passage sur tapis rouge en ensemble bleu ciel, dossard 04. Un événement local, hors du périmètre du studio.",
      en: "Walking the red carpet in a sky-blue outfit, bib 04. A local event, outside the studio's scope.",
    },
    category: "portrait",
    alt: {
      fr: "Rosaire Kakpo en ensemble bleu ciel marche sur un tapis rouge, dossard « Candidat 04 » épinglé sur la poitrine.",
      en: "Rosaire Kakpo in a sky-blue outfit walks a red carpet, a “Candidate 04” bib pinned to his chest.",
    },
    width: 1600,
    height: 1066,
    date: "2026-12",
    people: "Rosaire Kakpo",
    place: "Cotonou, Bénin",
  },
  {
    slug: "the-krafter-logo",
    file: "the-krafter-logo",
    title: {
      fr: "Le logo THE KRAFTER",
      en: "The THE KRAFTER logo",
    },
    caption: {
      fr: "Le logo complet : monogramme K, orbite orange et bleue, signature « Créer · Inspirer · Impacter ».",
      en: "The full logo: K monogram, orange and blue orbit, “Créer · Inspirer · Impacter” signature.",
    },
    category: "design",
    alt: {
      fr: "Logo THE KRAFTER : monogramme K orange et bleu inscrit dans une orbite, nom en capitales et signature Créer Inspirer Impacter.",
      en: "THE KRAFTER logo: orange and blue K monogram inside an orbit, the name in capitals and the Créer Inspirer Impacter signature.",
    },
    width: 1254,
    height: 1254,
    date: "2026-10",
    people: "THE KRAFTER",
  },
  {
    slug: "affiche-the-game-changer",
    file: "affiche-the-game-changer",
    title: {
      fr: "Affiche The Game Changer",
      en: "The Game Changer poster",
    },
    caption: {
      fr: "Affiche éditoriale en noir et blanc : cinq portraits en bandes verticales, filet rouge et titre en bas de cadre.",
      en: "Editorial black and white poster: five portraits in vertical strips, red rule and title at the foot of the frame.",
    },
    category: "design",
    alt: {
      fr: "Affiche noire : cinq portraits d'hommes en costume en bandes verticales, titre « The Game Changer » et filet rouge sur le côté.",
      en: "Black poster: five portraits of suited men in vertical strips, the title “The Game Changer” and a red rule down the side.",
    },
    width: 736,
    height: 920,
    date: "2026-09",
    people: "THE KRAFTER",
  },
  {
    slug: "affiche-developpeur-next-project",
    file: "affiche-developpeur-next-project",
    title: {
      fr: "Affiche développeur, next project",
      en: "Developer poster, next project",
    },
    caption: {
      fr: "Affiche verte et noire : portrait de développeur et titre en trois lignes, « Let me handle your next project ».",
      en: "Green and black poster: developer portrait and a three-line headline, “Let me handle your next project”.",
    },
    category: "design",
    alt: {
      fr: "Affiche verte : portrait d'un développeur à lunettes, titre « Let me handle your next project » et pseudo abiola.create en bas.",
      en: "Green poster: portrait of a developer in glasses, the headline “Let me handle your next project” and the handle abiola.create below.",
    },
    width: 736,
    height: 935,
    date: "2026-09",
    people: "THE KRAFTER",
  },
  {
    slug: "affiche-agent-immobilier",
    file: "affiche-agent-immobilier",
    title: {
      fr: "Affiche « I'm Abiola »",
      en: "“I'm Abiola” poster",
    },
    caption: {
      fr: "Affiche de présentation professionnelle : portrait détouré sur fond noir, rôles reliés par des annotations.",
      en: "Professional introduction poster: cut-out portrait on black, roles linked by annotations.",
    },
    category: "design",
    alt: {
      fr: "Affiche noire : homme en costume les bras croisés, texte « Hello, I'm Abiola » et rôles annotés autour de lui.",
      en: "Black poster: a man in a suit with folded arms, the text “Hello, I'm Abiola” and annotated roles around him.",
    },
    width: 735,
    height: 919,
    date: "2026-09",
    people: "THE KRAFTER",
  },
  {
    slug: "design-carte-numero-02",
    file: "design-carte-numero-02",
    title: {
      fr: "Carte numérotée, 02",
      en: "Numbered card, 02",
    },
    caption: {
      fr: "Étude de carte numérotée : rectangle orange en relief sur fond vert sombre.",
      en: "Numbered card study: an embossed orange rectangle on dark green.",
    },
    category: "design",
    alt: {
      fr: "Rectangle orange en relief portant le chiffre 02, posé sur un fond vert très sombre.",
      en: "An embossed orange rectangle bearing the number 02, set on a very dark green background.",
    },
    width: 736,
    height: 736,
    date: "2026-09",
    people: "THE KRAFTER",
  },
  {
    slug: "fantome-3d",
    file: "the-krafter-fantome-3d",
    title: {
      fr: "Forme 3D, fantôme iridescent",
      en: "3D form, iridescent ghost",
    },
    caption: {
      fr: "Forme 3D rendue : dégradé iridescent sur fond noir. Une recherche de matière pour les visuels de marque.",
      en: "Rendered 3D form: iridescent gradient on black. A material study for brand visuals.",
    },
    category: "design",
    alt: {
      fr: "Forme 3D en forme de fantôme, dégradé violet et orange iridescent, sur fond noir.",
      en: "A ghost-shaped 3D form with an iridescent purple and orange gradient on black.",
    },
    width: 736,
    height: 1308,
    date: "2026-06",
    people: "THE KRAFTER",
  },
  {
    slug: "forme-3d-abstraite",
    file: "the-krafter-forme-3d-abstraite",
    title: {
      fr: "Forme 3D abstraite",
      en: "Abstract 3D form",
    },
    caption: {
      fr: "Ruban de verre tordu, violet et orange. La même famille de matière que le portail d'accueil.",
      en: "A twisted glass ribbon, purple and orange. The same material family as the home portal.",
    },
    category: "design",
    alt: {
      fr: "Ruban de verre 3D torsadé aux reflets violets et orange, sur fond noir.",
      en: "A twisted 3D glass ribbon with purple and orange reflections on black.",
    },
    width: 736,
    height: 736,
    date: "2026-06",
    people: "THE KRAFTER",
  },
  {
    slug: "degrade-abstrait",
    file: "the-krafter-degrade-abstrait",
    title: {
      fr: "Dégradé abstrait",
      en: "Abstract gradient",
    },
    caption: {
      fr: "Fond dégradé orange et bleu profond, flou de mouvement. Une nappe de couleur, sans objet.",
      en: "Orange and deep blue gradient background, motion blur. A field of colour, no object.",
    },
    category: "design",
    alt: {
      fr: "Dégradé flou passant de l'orange brûlé au bleu profond.",
      en: "A blurred gradient moving from burnt orange to deep blue.",
    },
    width: 736,
    height: 1600,
    date: "2026-06",
    people: "THE KRAFTER",
  },
];

/** Largest natural width, used for the `og:image` of the gallery page. */
export const galleryLead = galleryItems.find((item) => item.slug === "portrait-costume-blanc-cercle-orange")!;
