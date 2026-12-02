/**
 * THE KRAFTER, bilingual content system.
 * French is the source language. `en` is typed against `fr`, so a missing or
 * misspelled key fails the build instead of silently falling back.
 *
 * Rule of honesty: no invented metric, testimonial, client count or ranking.
 * Anything not confirmed lives in data/projects.ts as an explicit note.
 */

export const fr = {
  localeTag: "fr",
  label: "Français",
  shortLabel: "FR",
  otherLabel: "English",

  meta: {
    home: {
      title: "Rosaire Kakpo — Développeur Frontend & UI/UX Designer au Bénin | THE KRAFTER",
      description:
        "Découvrez Rosaire Kakpo, développeur Frontend et designer UI/UX basé au Bénin. Explorez ses projets web, ses interfaces React et Next.js, son approche design et ses expériences numériques.",
    },
    about: {
      title: "À propos de Rosaire Kakpo — Parcours, Frontend & UI/UX | THE KRAFTER",
      description:
        "Qui est Rosaire Kakpo ? Développeur frontend et designer UI/UX au Bénin, étudiant aux Cours Sonou et à la FLLAC, membre de The InnerBuild et Lynus Labo.",
    },
    services: {
      title: "Services Frontend Development & UI/UX Design | Rosaire Kakpo",
      description:
        "Quatre services concrets : développement frontend React et Next.js, UI/UX design, produits numériques et e-commerce. Une méthode en quatre étapes.",
    },
    projects: {
      title: "Projets web de Rosaire Kakpo — Frontend, UI/UX et expériences numériques",
      description:
        "Douze projets de Rosaire Kakpo, dont six études de cas détaillées : SkillBridge, Campusly, Blue Inova, Apple Confidence, Tontine Chain et Portfolio Synnova.",
    },
    skills: {
      title: "Compétences Frontend & UI/UX — React, Next.js, TypeScript | Rosaire Kakpo",
      description:
        "Les outils que Rosaire Kakpo utilise vraiment : HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind, GSAP, Three.js, Firebase. Aucun pourcentage inventé.",
    },
    blog: {
      title: "Journal — notes de design et de code | Rosaire Kakpo",
      description:
        "Le journal de THE KRAFTER : notes sur le design, le code et les produits numériques. Aucun article n’est publié à ce jour, cet espace est en préparation.",
    },
    gallery: {
      title: "Galerie — Rosaire Kakpo, portraits, terrain et design",
      description:
        "Portraits, sessions de terrain et visuels de marque de Rosaire Kakpo (THE KRAFTER), développeur frontend et designer UI/UX à Cotonou. Vingt-six images légendées, en haute résolution.",
    },
    contact: {
      title: "Contacter Rosaire Kakpo — développeur frontend au Bénin",
      description:
        "Un site à concevoir ou une interface à repenser ? Écrivez à Rosaire Kakpo : formulaire de contact, e-mail direct, réponse sous 48 h ouvrées.",
    },
    notFound: {
      title: "Page introuvable · THE KRAFTER",
      description: "Cette page n’existe pas ou a été déplacée.",
    },
  },

  nav: {
    label: "Navigation principale",
    home: "Accueil",
    about: "À propos",
    services: "Services",
    projects: "Projets",
    skills: "Compétences",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    open: "Ouvrir la navigation",
    railLabel: "Navigation rapide",
  },

  common: {
    ctaProjects: "Découvrir mes projets",
    ctaAbout: "À propos de moi",
    ctaContact: "Travaillons ensemble",
    ctaWork: "Travaillons ensemble",
    viewCase: "Voir l’étude de cas",
    cursorView: "Voir",
    previous: "Projet précédent",
    next: "Projet suivant",
    viewAllProjects: "Voir tous les projets",
    allProjects: "Tous les projets",
    nextProject: "Projet suivant",
    backToProjects: "Retour aux projets",
    readMore: "Lire",
    scroll: "Défiler",
    available: "Disponible pour des missions",
    location: "Cotonou, Bénin",
    theme: "Thème",
    themeLight: "Mode clair",
    themeDark: "Mode sombre",
    language: "Langue",
    switchLanguage: "Passer en anglais",
    signature: "Créer • Inspirer • Impacter",
    signatureShort: "Créer · Inspirer · Impacter",
    signatureLine: "DESIGNED IN BENIN. BUILT FOR THE DIGITAL WORLD.",
    concept: "Design × Code × Impact",
    year: "2026",
    selected: "Sélection",
    close: "Fermer",
    external: "(ouvre un nouvel onglet)",
    loading: "Chargement",
    skip: "Aller au contenu",
    backHome: "Retour à l’accueil",
    todo: "À confirmer",
  },

  brand: {
    name: "THE KRAFTER",
    studio: "Studio personnel de Rosaire Kakpo",
    logoAlt: "THE KRAFTER, logo officiel",
  },

  header: {
    cta: "Travaillons ensemble",
    badge: "Frontend × UI/UX",
    menuLabel: "Ouvrir le menu",
    navLabel: "Navigation",
  },

  hero: {
    firstName: "ROSAIRE",
    lastName: "KAKPO",
    role: "Frontend Developer × UI/UX Designer",
    statement: "JE CONÇOIS. JE CONSTRUIS. J’IMPACTE.",
    portraitAlt:
      "Portrait de Rosaire Kakpo en costume blanc et chemise noire, devant un grand disque orange.",
    scrollHint: "Faites défiler",
  },
  marquee: {
    words: ["Design", "Code", "Impact"],
    separator: "•",
  },

  home: {
    selected: {
      index: "02",
      kicker: "Travaux sélectionnés",
      title: "Projets qui tiennent debout",
      intro:
        "Une sélection courte, servie par des études de cas complètes. Le reste du travail, y compris les projets en cours et les collaborations, vit sur la page Projets.",
      meta: "2024 / 2026",
    },
    portal: {
      lineA: "Trois projets,",
      lineB: "une même exigence.",
      lede: "Un portail s’ouvre sur le travail : des interfaces conçues et construites du premier croquis au dernier déploiement.",
      visualAlt: "Séquence graphique : un volume orange s’ouvre en portail et révèle le K de THE KRAFTER.",
    },
    designCode: {
      index: "03",
      kicker: "Expérience interactive",
      title: "Design × Code",
      intro:
        "Une même intention traverse chaque étape : la structure naît du wireframe, la direction artistique fixe les règles, les composants les rendent réutilisables, le code les rend vraies. Faites défiler pour avancer dans la chaîne.",
      steps: [
        {
          id: "wireframe",
          label: "Wireframe",
          caption: "Squelette",
          text: "Ordre de lecture, grilles, priorités. Rien de décoratif : la structure doit déjà raconter l’histoire.",
        },
        {
          id: "design",
          label: "UI Design",
          caption: "Direction artistique",
          text: "Typographie éditoriale, palette maîtrisée, orange utilisé avec intention. Les règles deviennent un système.",
        },
        {
          id: "component",
          label: "Component",
          caption: "Système",
          text: "Chaque bloc devient un composant typé, documenté, réutilisable, du bouton au formulaire complet.",
        },
        {
          id: "code",
          label: "Code",
          caption: "Construction",
          text: "React, TypeScript, Tailwind. Accessibilité, performance et animations pilotées proprement, sans dette.",
        },
        {
          id: "product",
          label: "Product",
          caption: "Impact",
          text: "Un produit cohérent, mesurable et maintenable, prêt à évoluer avec son usage réel.",
        },
      ],
      hint: "Continuez à faire défiler",
    },
    competencies: {
      index: "01",
      kicker: "Compétences",
      titleLead: "Ce que je",
      titleEm: "maîtrise",
      intro:
        "Dix-huit outils, quatre familles, aucune barre de progression. Ce sont ceux que j’utilise réellement, du premier composant React au dernier déploiement.",
      cta: "Explorer mes compétences",
      groups: [
        {
          id: "frontend",
          label: "Frontend Engineering",
          note: "Les fondations, puis React et Next.js pour construire des interfaces typées et rapides.",
        },
        {
          id: "creative",
          label: "UI/UX & Creative Development",
          note: "De la maquette Figma au mouvement : le design et son exécution dans le même geste.",
        },
        {
          id: "data",
          label: "Data & Intégrations",
          note: "Authentification, base de données et services tiers, branchés proprement.",
        },
        {
          id: "tools",
          label: "Outils & Workflow",
          note: "Versionner, livrer, recommencer : le quotidien de la mise en production.",
        },
      ],
    },
    services: {
      index: "05",
      kicker: "Services",
      title: "Ce que je fais",
      intro:
        "Quatre terrains d’intervention, une seule exigence : que le design et le code racontent la même chose.",
      cta: "Voir le détail des services",
    },
    process: {
      index: "06",
      kicker: "Méthode",
      title: "Comment je travaille",
      intro:
        "Un processus court, documenté et sans zone d’ombre. Vous savez toujours où en est le projet.",
      steps: [
        {
          label: "Cadrage",
          text: "Objectifs, publics, contraintes techniques. Un brief écrit et validé avant toute maquette.",
        },
        {
          label: "Direction",
          text: "Architecture de l’information, système typographique, palette et principes de mouvement.",
        },
        {
          label: "Construction",
          text: "Composants React typés, intégration responsive, animations GSAP et contrôle d’accessibilité.",
        },
        {
          label: "Livraison",
          text: "Tests sur appareils réels, optimisation, passation du code et documentation de maintenance.",
        },
      ],
    },
    about: {
      index: "05",
      kicker: "Profil",
      title: "Rosaire Kakpo",
      role: "Frontend Developer × UI/UX Designer",
      paragraphs: [
        "Je suis développeur frontend et designer d’interface, basé à Cotonou. Je travaille à l’endroit exact où le design prend forme : là où une décision typographique devient une ligne de CSS.",
        "Mon terrain de jeu : des produits numériques lisibles, rapides et durables, avec une direction artistique assumée. J’aime les grilles, les grands espaces négatifs et les animations qui expliquent au lieu de décorer.",
      ],
      cta: "Lire mon parcours",
      disciplinesLabel: "Terrains",
      disciplines: [
        "Frontend Development",
        "UI/UX Design",
        "Produits numériques",
        "E-commerce",
        "Création digitale",
      ],
      facts: [
        { label: "Basé à", value: "Cotonou, Bénin" },
        { label: "Discipline", value: "Design × Code" },
        { label: "Langues", value: "Français, Anglais" },
        { label: "Collaboration", value: "À distance, international" },
      ],
    },
    story: {
      index: "09",
      kicker: "La marque",
      titleLead: "L’histoire de",
      titleEm: "THE KRAFTER",
      paragraphs: [
        "THE KRAFTER est né d’une conviction simple : une interface est un objet fabriqué. Elle a un auteur, des contraintes, une structure et une finition.",
        "Le nom vient de l’artisan : celui qui connaît son matériau, qui répète le geste, qui signe son travail. Le numérique n’y échappe pas : derrière chaque écran soigné, il y a des décisions précises et beaucoup de travail invisible.",
      ],
      principles: [
        { title: "Créer", text: "Partir d’une intention, pas d’un template." },
        { title: "Inspirer", text: "Donner envie d’avancer, sans crier." },
        { title: "Impacter", text: "Livrer un produit qui sert vraiment." },
      ],
      signatureLine: "Designed in Benin. Built for the digital world.",
    },
    journey: {
      index: "04",
      kicker: "Parcours & communauté",
      title: "Ce qui m’a construit",
      intro:
        "Deux formations en cours, trois communautés, quatre expériences de terrain. Ce que j’apprends en dehors du code nourrit la façon dont je conçois.",
      cta: "Le parcours complet",
      stats: [
        { value: "02", label: "Parcours académiques", hint: "Les Cours Sonou · FLLAC" },
        { value: "03", label: "Communautés", hint: "InnerBuild · Excellence Team · Lynus Labo" },
        { value: "04", label: "Hackathons & immersions", hint: "Compétitions · événements · immersions" },
      ],
      resultsLabel: "The InnerBuild, deux saisons",
    },
    blog: {
      index: "07",
      kicker: "Journal",
      title: "Notes de terrain",
      intro:
        "Le journal est en préparation. Aucun article n’est publié à ce jour. Je préfère un espace vide honnête à un historique inventé.",
      cta: "Voir le journal",
      emptyLabel: "Aucun article publié",
    },
    cta: {
      kicker: "Prochaine étape",
      lines: ["TRAVAILLONS", "ENSEMBLE."],
      text: "Un site à concevoir, une interface à repenser, un produit à construire ? Décrivez-moi le contexte : je réponds sous 48 h ouvrées avec une première lecture du projet.",
      email: "kakporosaire953@gmail.com",
    },
  },

  about: {
    morph: ["COMPRENDRE", "TESTER", "TRANSMETTRE"],
    kicker: "À propos",
    title: "Un artisan du numérique",
    intro:
      "Frontend developer, designer UI/UX et créateur de contenu tech basé au Bénin. Je conçois des systèmes visuels et je les construis moi-même, du premier croquis au dernier commit.",
    portraitCaption: "Studio personnel, Cotonou, Bénin",
    meta: {
      discipline: "Discipline",
      disciplineValue: "Frontend × UI/UX × Contenu",
      study: "Formation",
      studyValue: "Deux parcours, 2e année",
    },
    identity: {
      title: "Identité",
      rows: [
        { label: "Nom", value: "Rosaire Kakpo" },
        { label: "Marque", value: "THE KRAFTER" },
        { label: "Métier", value: "Frontend Developer × UI/UX Designer × Tech Content Creator" },
        { label: "Basé à", value: "Cotonou, Bénin" },
        { label: "Signature", value: "Créer • Inspirer • Impacter" },
      ],
    },
    answer: {
      kicker: "En une phrase",
      title: "Qui est Rosaire Kakpo ?",
      body: "Rosaire Kakpo, connu sous le nom THE KRAFTER, est un développeur frontend et designer UI/UX basé au Bénin. Il conçoit et développe des interfaces web en React et Next.js, étudie à l’Institut Universitaire Les Cours Sonou (deuxième année) et en anglais à la FLLAC (deuxième année), et participe à des communautés tech et à des hackathons.",
      facts: [
        { label: "Nom complet", value: "Rosaire Kakpo" },
        { label: "Identité", value: "THE KRAFTER" },
        { label: "Métier", value: "Frontend Developer × UI/UX Designer" },
        { label: "Basé à", value: "Cotonou, Bénin" },
      ],
    },
    faq: {
      index: "07",
      kicker: "Questions directes",
      title: "Les réponses courtes",
      intro:
        "Ce qu’un recruteur ou un client cherche en premier, sans détour et sans superlatif.",
      items: [
        {
          question: "Que fait Rosaire Kakpo ?",
          answer:
            "Il conçoit et développe des sites et produits web : architecture de l’information, direction artistique, composants React typés, animations GSAP et intégration responsive. Il publie ses projets avec le statut réel de chacun.",
        },
        {
          question: "Quelles sont ses spécialités ?",
          answer:
            "Le développement frontend (React, Next.js, TypeScript), le design d’interface et de systèmes visuels, et la création de contenu tech. Il ne se présente ni comme fullstack ni comme expert de services qu’il ne pratique pas.",
        },
        {
          question: "Quels projets a-t-il réalisés ?",
          answer:
            "SkillBridge, Campusly, Blue Inova, Apple Confidence, Tontine Chain et le portfolio de Synnova Tocloe disposent d’une étude de cas complète. Six autres projets sont listés et encore en cours de documentation.",
        },
        {
          question: "Quelles communautés et quels hackathons ?",
          answer:
            "Membre de The InnerBuild (3e place à la première saison, 2e à la deuxième), d’Excellence Team et de Lynus Labo. Il a participé au MIABE Hackathon (8e place en équipe), aux Arduino Days 2026, au Cursor Hackathon 2026 et à la piscine immersive Epitech 2026.",
        },
        {
          question: "Comment le contacter ?",
          answer:
            "Par e-mail à kakporosaire953@gmail.com ou via le formulaire de contact du site. La réponse arrive sous 48 heures ouvrées, avec une première lecture du projet.",
        },
      ],
    },
    academic: {
      index: "01",
      kicker: "Formation",
      title: "Deux parcours, en parallèle",
      note: "Les deux sont en cours. Je ne publie ni date de diplôme ni mention.",
      intro:
        "J’avance sur deux fronts académiques en même temps, tous les deux en deuxième année. L’un nourrit la méthode, l’autre nourrit la langue dans laquelle je travaille au quotidien.",
      levelLabel: "Niveau",
      programmeLabel: "Parcours",
    },
    communities: {
      index: "02",
      kicker: "Communautés & engagement",
      title: "Là où j’apprends en équipe",
      intro:
        "Trois communautés, trois façons de progresser. Ce sont des engagements de terrain, pas des lignes de CV.",
      roleLabel: "Rôle",
      resultsLabel: "Résultats",
      flagshipLabel: "Communauté phare",
      resultNote: "Résultat obtenu en communauté, distinct des hackathons.",
    },
    experiences: {
      index: "03",
      kicker: "Hackathons & expériences",
      title: "Sur le terrain",
      intro:
        "Compétitions, événements et immersions. Je distingue volontairement les trois : un classement n’a pas la même valeur qu’une journée de découverte.",
      kinds: {
        competition: "Compétition",
        event: "Événement",
        immersion: "Immersion",
      },
      placementLabel: "Classement",
      teamNote: "Résultat d’équipe",
    },
    philosophy: {
      index: "04",
      kicker: "Philosophie",
      title: "Trois convictions",
      items: [
        {
          title: "La structure avant le style",
          text: "Une interface tient d’abord par son architecture : hiérarchie, grille, ordre de lecture. Le style vient habiller une structure qui fonctionne déjà.",
        },
        {
          title: "Le mouvement doit expliquer",
          text: "Une animation sert à montrer un changement d’état, une continuité, une relation. Si elle ne raconte rien, elle disparaît.",
        },
        {
          title: "Le code fait partie du design",
          text: "Une maquette n’existe que si elle est construite avec soin : performance, accessibilité, responsive, maintenabilité.",
        },
      ],
    },
    path: {
      index: "06",
      kicker: "Trajectoire",
      title: "Comment j’en suis arrivé là",
      note: "Chapitres thématiques : je ne publie pas de dates que je ne peux pas confirmer.",
      chapters: [
        {
          label: "Origine",
          title: "Cotonou",
          text: "Grandir au Bénin, dans un environnement où le numérique avance vite et où les outils manquent. Apprendre à faire beaucoup avec peu : c’est là que se forme le réflexe de l’essentiel.",
        },
        {
          label: "Apprentissage",
          title: "Le code, puis le design",
          text: "Le développement web comme porte d’entrée : HTML, CSS, JavaScript, puis React et Next.js. Très vite, une évidence : la qualité d’un produit se joue autant dans l’interface que dans le code.",
        },
        {
          label: "Pratique",
          title: "Produits, hackathons, clients",
          text: "Des projets étudiants, des plateformes e-commerce, un hackathon, des portfolios pour des professionnels. Chaque projet ajoute une contrainte : conversion, accessibilité, multilingue, performance.",
        },
        {
          label: "Aujourd’hui",
          title: "THE KRAFTER",
          text: "Une pratique indépendante qui réunit design et développement sous une même signature : concevoir le système, puis le construire avec précision.",
        },
      ],
    },
    approach: {
      index: "05",
      kicker: "Approche",
      title: "Design et développement, même geste",
      text: "Je travaille en boucle courte : une intention de design, un prototype, un composant, un test sur appareil réel. Les allers-retours entre Figma et l’éditeur de code sont volontaires : c’est là que naissent les détails justes : un espacement, une vitesse d’animation, une couleur d’état.",
      bullets: [
        "Systèmes de design construits en même temps que les composants",
        "Direction artistique typographique, pas de template",
        "Animation pensée dès la maquette (GSAP, anime.js, Three.js)",
        "Contrôle d’accessibilité avant livraison",
      ],
    },
    selected: {
      index: "08",
      kicker: "Projets sélectionnés",
      note: "Six études de cas documentées.",
    },
    cta: {
      title: "La suite ?",
      text: "Le plus simple est encore de parler du projet.",
    },
  },

  services: {
    morph: ["CADRER", "DESSINER", "CONSTRUIRE"],
    kicker: "Services",
    title: "Concevoir et construire",
    intro:
      "Je travaille en solo, en direct avec vous. Un seul interlocuteur pour le design et le développement, ce qui réduit les allers-retours et garde la cohérence jusqu’à la mise en ligne.",
    listTitle: "Quatre terrains d’intervention",
    includesLabel: "Ce que cela comprend",
    forWhomLabel: "Pour qui",
    processTitle: "Le déroulé",
    processNote:
      "Chaque mission commence par un cadrage écrit. Le périmètre, les livrables et le calendrier sont validés avant de commencer.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Travaillez-vous à distance ?",
        a: "Oui. Les échanges se font en visioconférence, avec un suivi écrit. Je suis basé à Cotonou et je travaille avec des clients sur plusieurs fuseaux horaires.",
      },
      {
        q: "Quel est le délai d’un projet ?",
        a: "Cela dépend du périmètre. Un site vitrine éditorial est plus rapide qu’une plateforme avec authentification. Le calendrier est fixé après le cadrage, pas avant.",
      },
      {
        q: "Quel est le budget ?",
        a: "Je ne publie pas de grille tarifaire figée : elle dépend du périmètre, du nombre d’écrans et du niveau d’animation. Décrivez votre besoin et je vous réponds avec une proposition claire.",
      },
      {
        q: "Livrez-vous le code source ?",
        a: "Oui. Le code vous appartient à la livraison, avec la documentation de lancement et de maintenance.",
      },
    ],
    cta: {
      title: "Un besoin précis ?",
      text: "Expliquez-moi le contexte, je vous dis honnêtement si je suis la bonne personne.",
    },
  },

  skills: {
    morph: ["APPRENDRE", "ASSEMBLER", "LIVRER"],
    kicker: "Compétences",
    title: "La stack, sans pourcentage",
    intro:
      "Je n’affiche pas de barres de progression ni de “niveau 92 %” : cela ne veut rien dire. Voici les technologies que j’utilise réellement, avec le contexte dans lequel je les mobilise.",
    coreTitle: "Cœur de métier",
    toolsTitle: "Outils et environnement",
    usedHere: "Utilisé sur ce site",
    toolsLabel: "outils",
    familiesLabel: "familles",
    usedLabel: "utilisés ici",
    methodTitle: "Méthode",
    methodItems: [
      "Architecture de l’information et wireframes",
      "Systèmes de design et bibliothèques de composants",
      "Motion design web (timelines, scroll-driven)",
      "Intégration responsive et tests sur appareils réels",
      "Contrôle d’accessibilité (clavier, contrastes, sémantique)",
      "Optimisation des performances et du chargement",
    ],
    honestNote:
      "Chaque ligne correspond à un usage réel sur mes projets. Les niveaux affichés ailleurs sous forme de pourcentages sont une fiction marketing que je laisse aux templates.",
    labTitle: "En exploration",
    labText:
      "Three.js et WebGL, génération d’assets, architectures serverless : utilisés avec mesure, quand cela apporte une valeur réelle au produit.",
    /** Internal links, written as sentences so a crawler reads where they lead. */
    related: {
      title: "Voir ces compétences en usage",
      links: [
        {
          label: "Les projets où elles ont servi",
          text: "Douze projets, dont six documentés du problème à la mise en ligne.",
          href: "/projets",
        },
        {
          label: "Les services proposés",
          text: "Développement frontend, UI/UX design, produits numériques et e-commerce.",
          href: "/services",
        },
        {
          label: "Le parcours et les communautés",
          text: "Formation, hackathons et engagements, sans dates inventées.",
          href: "/a-propos",
        },
      ],
    },
  },

  projects: {
    kicker: "Projets",
    // The morphing sequence of the projects page: the three words the work is
    // actually about, in the order the method uses them. Readable as a sentence
    // by any crawler or screen reader; the animation only re-sets it.
    morph: ["CONCEVOIR", "DÉVELOPPER", "ÉPROUVER"],
    horizontal: {
      chapterTitle: "Six études de cas, un seul geste",
      intro: "Faites défiler horizontalement",
      progress: "Chapitre",
      hint: "Le défilement vertical fait avancer les projets",
      all: "Tous les projets",
    },
    title: "Travaux",
    intro:
      "Des projets conçus et développés par THE KRAFTER. Ceux qui ont une étude de cas s’ouvrent en entier ; les autres restent des fiches honnêtes, tant que leur documentation n’est pas prête.",
    filterLabel: "Filtrer par nature",
    all: "Tous",
    roles: {
      design: "Design & développement",
      development: "Développement",
      designOnly: "Direction artistique",
    },
    emptyImage: "Visuel non publié",
    statuses: {
      completed: "Terminé",
      "in-progress": "En cours",
      experimental: "Expérimental",
      collaborative: "Collaboratif",
      documenting: "En documentation",
    },
    caseStudy: {
      overview: "Vue d’ensemble",
      context: "Contexte",
      challenge: "Enjeu",
      approach: "Approche",
      design: "Design",
      development: "Développement",
      technical: "Détails techniques",
      results: "Résultat",
      resultsNone:
        "Aucun indicateur public n’est publié pour ce projet. Je ne publie pas de chiffres que je ne peux pas justifier.",
      role: "Rôle",
      year: "Année",
      category: "Nature",
      stack: "Stack",
      index: "Projet",
      next: "Projet suivant",
      allCases: "Toutes les études de cas",
      gallery: "Captures",
      live: "Voir le site",
      livePending: "Lien non publié",
    },
  },

  blog: {
    morph: ["NOTER", "TESTER", "PUBLIER"],
    kicker: "Journal",
    title: "Notes de terrain",
    intro:
      "Un journal sur le design d’interface, le frontend et les produits numériques. Il est en préparation : aucun article n’est publié pour l’instant.",
    emptyTitle: "Aucun article publié à ce jour",
    emptyText:
      "Je préfère un état vide honnête à un faux historique de publication. Les premiers textes paraîtront ici dès qu’ils seront prêts.",
    upcomingTitle: "Sujets en préparation",
    upcomingNote: "Titres de travail, non publiés.",
    upcoming: [
      {
        title: "Pourquoi je n’affiche pas de pourcentage de compétences",
        topic: "Design d’interface",
      },
      {
        title: "Scroll-driven, sans bloquer le scroll",
        topic: "Motion · GSAP",
      },
      {
        title: "Construire un système typographique éditorial pour le web",
        topic: "Typographie",
      },
    ],
    subscribeTitle: "Être prévenu de la publication",
    subscribeText:
      "Aucune newsletter n’est branchée. Écrivez-moi un e-mail si vous voulez être tenu informé.",
    cta: "M’écrire",
  },

  gallery: {
    morph: ["VOIR", "ARCHIVER", "MONTRER"],
    index: "08",
    kicker: "Galerie",
    title: "Ce qui reste des images",
    intro:
      "Portraits, sessions de terrain, visuels de marque : tout ce que le site ne montre pas au premier écran, gardé ici en un seul endroit. Chaque image est un fichier réel, légendé, en haute résolution.",
    countLabel: "Images",
    filterLabel: "Filtrer par famille",
    allLabel: "Tout",
    openLabel: "Agrandir",
    closeLabel: "Fermer l’image",
    prevLabel: "Image précédente",
    nextLabel: "Image suivante",
    note: "Ces images sont des pièces de travail, pas des décors. Aucune banque d’images, aucun visuel généré.",
    cta: "Travaillons ensemble",
  },

  contact: {
    morph: ["ÉCRIRE", "CADRER", "LANCER"],
    kicker: "Contact",
    title: "Parlons du projet",
    intro:
      "Décrivez le contexte en quelques lignes. Je réponds sous 48 h ouvrées, avec une première lecture honnête de ce qui est réaliste, même si la réponse est non.",
    direct: "Direct",
    emailLabel: "E-mail",
    locationLabel: "Localisation",
    availabilityLabel: "Disponibilité",
    availabilityValue: "Ouvert aux nouvelles missions",
    responseLabel: "Délai de réponse",
    responseValue: "48 h ouvrées",
    form: {
      title: "Brief express",
      name: "Nom",
      namePlaceholder: "Votre nom",
      email: "E-mail",
      emailPlaceholder: "vous@exemple.com",
      projectType: "Type de projet",
      projectTypes: [
        "Site vitrine éditorial",
        "Produit numérique / application",
        "Refonte UI/UX",
        "E-commerce",
        "Autre",
      ],
      message: "Message",
      messagePlaceholder:
        "Contexte, objectif, échéance envisagée… quelques lignes suffisent.",
      submit: "Envoyer le brief",
      sending: "Envoi…",
      required: "Champ requis",
      invalidEmail: "Adresse e-mail invalide",
      minMessage: "Décrivez le projet en quelques mots (20 caractères minimum).",
      errorTitle: "Envoi non configuré",
      errorText:
        "Aucun service d’envoi n’est branché sur ce portfolio. Votre brief n’a pas été transmis.",
      fallbackTitle: "Deux options fonctionnent dès maintenant",
      fallbackMailto: "Ouvrir dans mon logiciel de messagerie",
      fallbackCopy: "Copier le brief",
      copied: "Brief copié",
      successTitle: "Brief transmis",
      successText: "Merci, je reviens vers vous sous 48 h ouvrées.",
      reset: "Écrire un autre message",
      privacy:
        "Les informations saisies servent uniquement à répondre à votre demande.",
      notice:
        "Aucun service d’envoi n’est branché pour l’instant : si l’envoi échoue, un e-mail prérempli reste disponible en un clic.",
    },
  },

  footer: {
    tagline: "Studio personnel de Rosaire Kakpo. Design × Code × Impact.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    elsewhereTitle: "Ailleurs",
    emailTitle: "Écrire",
    rights: "Tous droits réservés.",
    builtWith: "Conçu et développé par THE KRAFTER",
    signature: "Créer • Inspirer • Impacter",
    location: "Cotonou, Bénin",
    themeNote: "Mode clair par défaut, mode sombre au choix.",
    statusLabel: "Statut",
    statusValue: "Ouvert aux missions",
    backTop: "Haut de page",
  },

  assistant: {
    launcher: "Assistant",
    launcherLong: "Ouvrir l’assistant",
    title: "KRAFTER / Guidance",
    subtitle: "Assistant intégré",
    engineNotice:
      "Assistant préprogrammé : aucune IA générative n’est connectée à ce portfolio. Il répond à partir des contenus du site.",
    greeting:
      "Bonjour, je suis l’assistant de THE KRAFTER. Je peux vous orienter vers les projets, les services, les compétences ou le contact.",
    placeholder: "Posez une question…",
    send: "Envoyer",
    newConversation: "Nouvelle conversation",
    close: "Fermer l’assistant",
    quickLabel: "Questions rapides",
    suggestions: [
      "Quels sont les projets récents ?",
      "Quels services proposes-tu ?",
      "Quelle est ta stack technique ?",
      "Comment te contacter ?",
      "Es-tu disponible ?",
    ],
    fallback:
      "Je n’ai pas de réponse préparée pour cette question. Je peux vous guider vers les projets, les services, les compétences, le journal ou le contact, ou vous écrire directement à kakporosaire953@gmail.com.",
    typing: "L’assistant écrit",
    you: "Vous",
    navigate: "Aller à",
    answerAbout:
      "Rosaire Kakpo, THE KRAFTER : frontend developer et UI/UX designer basé à Cotonou. Il conçoit des systèmes visuels et construit les interfaces qui les rendent réelles.",
    answerProjects:
      "Trois projets principaux : SkillBridge (mise en relation talents / opportunités), Campusly (plateforme académique pour l’UAC) et Blue Inova. S’y ajoutent Apple Confidence, Tontine Chain et le portfolio de Synnova Tocloe.",
    answerSkills:
      "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, GSAP, Framer Motion, Firebase, Supabase, REST APIs, Git et Vercel. Aucun pourcentage affiché : chaque technologie est accompagnée de son contexte d’usage.",
    answerServices:
      "Quatre services : frontend development, UI/UX design, produits numériques et e-commerce. Chaque mission commence par un cadrage écrit, puis direction artistique, construction et livraison documentée.",
    answerContact:
      "Le formulaire de contact fonctionne mais aucun service d’envoi n’est branché : l’alternative fiable est l’e-mail kakporosaire953@gmail.com.",
    answerAvailability:
      "Disponible pour des missions à distance, depuis Cotonou. Réponse sous 48 h ouvrées.",
    answerBlog:
      "Le journal est en préparation : aucun article n’est publié à ce jour. Trois sujets sont annoncés sur la page Journal.",
    answerDesign:
      "La direction artistique est éditoriale et architecturale : une seule typographie, Manrope, épaulée par IBM Plex Mono pour les index et les annotations, palette paper / navy / orange, beaucoup d’espace négatif et un orange utilisé avec intention.",
    answerMotion:
      "GSAP orchestre les timelines (hero, révélations au scroll, section Design × Code épinglée, transitions Flip), anime.js dessine les tracés SVG, Three.js anime la scène orbitale du hero.",
  },

  intro: {
    label: "Introduction THE KRAFTER",
    void: "THE KRAFTER / DIGITAL CRAFT",
    skip: "Passer",
    brand: "Construction de la marque",
    person: "Rosaire Kakpo",
    loading: "Chargement",
    place: "Cotonou, Bénin",
  },

  a11y: {
    newTab: "ouvre un nouvel onglet",
    currentPage: "page actuelle",
    themeToggle: "Changer de thème, actuellement",
    langToggle: "Changer de langue, actuellement",
    decorative: "Élément décoratif",
    closeDialog: "Fermer la fenêtre",
    orbitCanvas: "Scène 3D décorative, aucune information essentielle",
    formError: "Erreur dans le formulaire",
    requiredMark: "obligatoire",
  },

  notFound: {
    code: "404",
    title: "Cette page n’existe pas",
    text: "Le lien est peut-être ancien, ou la page a été déplacée. Le portfolio, lui, est toujours là.",
    cta: "Retour à l’accueil",
  },
};

export const en: typeof fr = {
  localeTag: "en",
  label: "English",
  shortLabel: "EN",
  otherLabel: "Français",

  meta: {
    home: {
      title: "Rosaire Kakpo — Frontend Developer & UI/UX Designer in Benin | THE KRAFTER",
      description:
        "Meet Rosaire Kakpo, a frontend developer and UI/UX designer based in Benin. Explore his web projects, React and Next.js interfaces, design approach and digital work.",
    },
    about: {
      title: "About Rosaire Kakpo — Background, Frontend & UI/UX | THE KRAFTER",
      description:
        "Who is Rosaire Kakpo? A frontend developer and UI/UX designer in Benin, studying at Les Cours Sonou and FLLAC, part of The InnerBuild and Lynus Labo.",
    },
    services: {
      title: "Frontend Development & UI/UX Design Services | Rosaire Kakpo",
      description:
        "Four concrete services: React and Next.js frontend development, UI/UX design, digital products and e-commerce. A four-step method, no vague engagement.",
    },
    projects: {
      title: "Web projects by Rosaire Kakpo — Frontend, UI/UX and digital experiences",
      description:
        "Twelve projects by Rosaire Kakpo, six with full case studies: SkillBridge, Campusly, Blue Inova, Apple Confidence, Tontine Chain and Portfolio Synnova.",
    },
    skills: {
      title: "Frontend & UI/UX skills — React, Next.js, TypeScript | Rosaire Kakpo",
      description:
        "The tools Rosaire Kakpo actually uses: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind, GSAP, Three.js, Firebase and Git. No invented percentages.",
    },
    blog: {
      title: "Journal — design and code notes | Rosaire Kakpo",
      description:
        "The KRAFTER journal: field notes on design, code and digital products. No article has been published yet.",
    },
    gallery: {
      title: "Gallery — Rosaire Kakpo, portraits, fieldwork and design",
      description:
        "Portraits, fieldwork sessions and brand visuals by Rosaire Kakpo (THE KRAFTER), frontend developer and UI/UX designer in Cotonou. Twenty-six captioned images, in high resolution.",
    },
    contact: {
      title: "Contact · THE KRAFTER",
      description:
        "Let’s talk about your project: contact form, direct email and current availability.",
    },
    notFound: {
      title: "Page not found · THE KRAFTER",
      description: "This page does not exist or has moved.",
    },
  },

  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    skills: "Skills",
    blog: "Journal",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    open: "Open navigation",
    railLabel: "Quick navigation",
  },

  common: {
    ctaProjects: "Explore my work",
    ctaAbout: "About me",
    ctaContact: "Let’s work together",
    ctaWork: "Let’s work together",
    viewCase: "View case study",
    cursorView: "View",
    previous: "Previous project",
    next: "Next project",
    viewAllProjects: "View all projects",
    allProjects: "All projects",
    nextProject: "Next project",
    backToProjects: "Back to projects",
    readMore: "Read",
    scroll: "Scroll",
    available: "Available for work",
    location: "Cotonou, Benin",
    theme: "Theme",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    language: "Language",
    switchLanguage: "Switch to French",
    signature: "Create • Inspire • Impact",
    signatureShort: "Create · Inspire · Impact",
    signatureLine: "DESIGNED IN BENIN. BUILT FOR THE DIGITAL WORLD.",
    concept: "Design × Code × Impact",
    year: "2026",
    selected: "Selection",
    close: "Close",
    external: "(opens a new tab)",
    loading: "Loading",
    skip: "Skip to content",
    backHome: "Back to home",
    todo: "To confirm",
  },

  brand: {
    name: "THE KRAFTER",
    studio: "Rosaire Kakpo’s personal studio",
    logoAlt: "THE KRAFTER, official logo",
  },

  header: {
    cta: "Let’s work together",
    badge: "Frontend × UI/UX",
    menuLabel: "Open menu",
    navLabel: "Navigation",
  },

  hero: {
    firstName: "ROSAIRE",
    lastName: "KAKPO",
    role: "Frontend Developer × UI/UX Designer",
    statement: "I DESIGN. I BUILD. I DELIVER.",
    portraitAlt:
      "Portrait of Rosaire Kakpo in a white suit and black shirt, in front of a large orange disc.",
    scrollHint: "Scroll",
  },

  marquee: {
    words: ["Design", "Code", "Impact"],
    separator: "•",
  },

  home: {
    selected: {
      index: "02",
      kicker: "Selected work",
      title: "Projects that hold up",
      intro:
        "A short selection, backed by complete case studies. The rest of the work, including projects in progress and collaborations, lives on the Projects page.",
      meta: "2024 / 2026",
    },
    portal: {
      lineA: "Three projects,",
      lineB: "one standard.",
      lede: "A portal opens onto the work: interfaces designed and built from the first sketch to the final deploy.",
      visualAlt: "Graphic sequence: an orange volume opens into a portal and reveals the K of THE KRAFTER.",
    },
    designCode: {
      index: "03",
      kicker: "Interactive experience",
      title: "Design × Code",
      intro:
        "One intention runs through every step: structure is born in the wireframe, art direction sets the rules, components make them reusable, code makes them real. Scroll to move through the chain.",
      steps: [
        {
          id: "wireframe",
          label: "Wireframe",
          caption: "Skeleton",
          text: "Reading order, grids, priorities. Nothing decorative: structure must already tell the story.",
        },
        {
          id: "design",
          label: "UI Design",
          caption: "Art direction",
          text: "Editorial typography, a controlled palette, orange used on purpose. The rules become a system.",
        },
        {
          id: "component",
          label: "Component",
          caption: "System",
          text: "Every block becomes a typed, documented, reusable component, from a button to a full form.",
        },
        {
          id: "code",
          label: "Code",
          caption: "Construction",
          text: "React, TypeScript, Tailwind. Accessibility, performance and animation driven cleanly, without debt.",
        },
        {
          id: "product",
          label: "Product",
          caption: "Impact",
          text: "A coherent, measurable and maintainable product, ready to evolve with real usage.",
        },
      ],
      hint: "Keep scrolling",
    },
    competencies: {
      index: "01",
      kicker: "Competencies",
      titleLead: "What I",
      titleEm: "master",
      intro:
        "Eighteen tools, four families, no progress bars. These are the ones I actually use, from the first React component to the last deploy.",
      cta: "Explore my competencies",
      groups: [
        {
          id: "frontend",
          label: "Frontend Engineering",
          note: "The foundations, then React and Next.js to build fast, typed interfaces.",
        },
        {
          id: "creative",
          label: "UI/UX & Creative Development",
          note: "From the Figma frame to the motion: design and its execution in one gesture.",
        },
        {
          id: "data",
          label: "Data & Integrations",
          note: "Authentication, databases and third-party services, wired properly.",
        },
        {
          id: "tools",
          label: "Tools & Workflow",
          note: "Version, ship, repeat: the everyday of getting to production.",
        },
      ],
    },
    services: {
      index: "05",
      kicker: "Services",
      title: "What I do",
      intro:
        "Four areas of work, one requirement: design and code must tell the same story.",
      cta: "See services in detail",
    },
    process: {
      index: "06",
      kicker: "Method",
      title: "How I work",
      intro:
        "A short, documented process with no grey areas. You always know where the project stands.",
      steps: [
        {
          label: "Framing",
          text: "Goals, audiences, technical constraints. A written brief, approved before any mockup.",
        },
        {
          label: "Direction",
          text: "Information architecture, type system, palette and motion principles.",
        },
        {
          label: "Build",
          text: "Typed React components, responsive integration, GSAP animation and accessibility checks.",
        },
        {
          label: "Delivery",
          text: "Testing on real devices, optimisation, code handover and maintenance documentation.",
        },
      ],
    },
    about: {
      index: "05",
      kicker: "Profile",
      title: "Rosaire Kakpo",
      role: "Frontend Developer × UI/UX Designer",
      paragraphs: [
        "I am a frontend developer and interface designer based in Cotonou. I work exactly where design takes shape: where a typographic decision becomes a line of CSS.",
        "My playground: legible, fast and durable digital products with a committed art direction. I like grids, generous negative space and animation that explains rather than decorates.",
      ],
      cta: "Read my story",
      disciplinesLabel: "Fields",
      disciplines: [
        "Frontend Development",
        "UI/UX Design",
        "Digital products",
        "E-commerce",
        "Digital creation",
      ],
      facts: [
        { label: "Based in", value: "Cotonou, Benin" },
        { label: "Discipline", value: "Design × Code" },
        { label: "Languages", value: "French, English" },
        { label: "Collaboration", value: "Remote, international" },
      ],
    },
    story: {
      index: "09",
      kicker: "The brand",
      titleLead: "The story of",
      titleEm: "THE KRAFTER",
      paragraphs: [
        "THE KRAFTER was born from a simple conviction: an interface is a manufactured object. It has an author, constraints, a structure and a finish.",
        "The name comes from the craftsman: someone who knows the material, repeats the gesture, signs the work. Digital is no different: behind every polished screen sit precise decisions and a lot of invisible work.",
      ],
      principles: [
        { title: "Create", text: "Start from an intention, not a template." },
        { title: "Inspire", text: "Make people want to move forward, without shouting." },
        { title: "Impact", text: "Ship a product that actually serves." },
      ],
      signatureLine: "Designed in Benin. Built for the digital world.",
    },
    journey: {
      index: "04",
      kicker: "Background & community",
      title: "What built me",
      intro:
        "Two ongoing courses, three communities, four field experiences. What I learn away from the code shapes the way I design.",
      cta: "The full background",
      stats: [
        { value: "02", label: "Academic paths", hint: "Les Cours Sonou · FLLAC" },
        { value: "03", label: "Communities", hint: "InnerBuild · Excellence Team · Lynus Labo" },
        { value: "04", label: "Hackathons & immersions", hint: "Competitions · events · immersions" },
      ],
      resultsLabel: "The InnerBuild, two seasons",
    },
    blog: {
      index: "07",
      kicker: "Journal",
      title: "Field notes",
      intro:
        "The journal is being prepared. No article has been published yet. I would rather show an honest empty space than an invented publishing history.",
      cta: "Visit the journal",
      emptyLabel: "No published articles",
    },
    cta: {
      kicker: "Next step",
      lines: ["LET’S BUILD", "SOMETHING."],
      text: "A site to design, an interface to rethink, a product to build? Describe the context: I reply within 48 business hours with a first honest read of the project.",
      email: "kakporosaire953@gmail.com",
    },
  },

  about: {
    morph: ["UNDERSTAND", "TEST", "PASS ON"],
    kicker: "About",
    title: "A digital craftsman",
    intro:
      "Frontend developer, UI/UX designer and tech content creator based in Benin. I design visual systems and build them myself, from the first sketch to the last commit.",
    portraitCaption: "Personal studio, Cotonou, Benin",
    meta: {
      discipline: "Discipline",
      disciplineValue: "Frontend × UI/UX × Content",
      study: "Education",
      studyValue: "Two tracks, year 2",
    },
    identity: {
      title: "Identity",
      rows: [
        { label: "Name", value: "Rosaire Kakpo" },
        { label: "Brand", value: "THE KRAFTER" },
        { label: "Role", value: "Frontend Developer × UI/UX Designer × Tech Content Creator" },
        { label: "Based in", value: "Cotonou, Benin" },
        { label: "Signature", value: "Create • Inspire • Impact" },
      ],
    },
    answer: {
      kicker: "In one sentence",
      title: "Who is Rosaire Kakpo?",
      body: "Rosaire Kakpo, known as THE KRAFTER, is a frontend developer and UI/UX designer based in Benin. He designs and builds web interfaces in React and Next.js, studies at Institut Universitaire Les Cours Sonou (second year) and English at FLLAC (second year), and takes part in tech communities and hackathons.",
      facts: [
        { label: "Full name", value: "Rosaire Kakpo" },
        { label: "Identity", value: "THE KRAFTER" },
        { label: "Role", value: "Frontend Developer × UI/UX Designer" },
        { label: "Based in", value: "Cotonou, Benin" },
      ],
    },
    faq: {
      index: "07",
      kicker: "Straight answers",
      title: "The short answers",
      intro:
        "What a recruiter or a client looks for first, without detours and without superlatives.",
      items: [
        {
          question: "What does Rosaire Kakpo do?",
          answer:
            "He designs and builds websites and web products: information architecture, art direction, typed React components, GSAP animation and responsive implementation. Every project is published with its real status.",
        },
        {
          question: "What are his specialities?",
          answer:
            "Frontend development (React, Next.js, TypeScript), interface and visual system design, and tech content creation. He does not present himself as fullstack, nor as an expert in services he does not practise.",
        },
        {
          question: "Which projects has he built?",
          answer:
            "SkillBridge, Campusly, Blue Inova, Apple Confidence, Tontine Chain and the Synnova Tocloe portfolio each have a complete case study. Six further projects are listed and still being documented.",
        },
        {
          question: "Which communities and hackathons?",
          answer:
            "Member of The InnerBuild (3rd place in season one, 2nd in season two), Excellence Team and Lynus Labo. He took part in the MIABE Hackathon (8th place as a team), Arduino Days 2026, the Cursor Hackathon 2026 and the Epitech immersive pool 2026.",
        },
        {
          question: "How to get in touch?",
          answer:
            "By email at kakporosaire953@gmail.com or through the contact form. Replies arrive within 48 business hours, with a first read of the project.",
        },
      ],
    },
    academic: {
      index: "01",
      kicker: "Education",
      title: "Two paths, in parallel",
      note: "Both are ongoing. I publish no graduation date and no distinction.",
      intro:
        "I am moving on two academic fronts at once, both in their second year. One feeds the method, the other feeds the language I work in every day.",
      levelLabel: "Level",
      programmeLabel: "Track",
    },
    communities: {
      index: "02",
      kicker: "Communities & engagement",
      title: "Where I learn as a team",
      intro:
        "Three communities, three ways to improve. These are field commitments, not CV lines.",
      roleLabel: "Role",
      resultsLabel: "Results",
      flagshipLabel: "Flagship community",
      resultNote: "A result earned as a community, distinct from hackathons.",
    },
    experiences: {
      index: "03",
      kicker: "Hackathons & experiences",
      title: "On the ground",
      intro:
        "Competitions, events and immersions. I keep the three apart on purpose: a ranking and a discovery day are not the same thing.",
      kinds: {
        competition: "Competition",
        event: "Event",
        immersion: "Immersion",
      },
      placementLabel: "Ranking",
      teamNote: "Team result",
    },
    philosophy: {
      index: "04",
      kicker: "Philosophy",
      title: "Three convictions",
      items: [
        {
          title: "Structure before style",
          text: "An interface holds through its architecture first: hierarchy, grid, reading order. Style dresses a structure that already works.",
        },
        {
          title: "Motion must explain",
          text: "Animation exists to show a state change, a continuity, a relationship. If it tells nothing, it goes.",
        },
        {
          title: "Code is part of the design",
          text: "A mockup only exists if it is built with care: performance, accessibility, responsiveness, maintainability.",
        },
      ],
    },
    path: {
      index: "06",
      kicker: "Path",
      title: "How I got here",
      note: "Thematic chapters: I do not publish dates I cannot confirm.",
      chapters: [
        {
          label: "Origin",
          title: "Cotonou",
          text: "Growing up in Benin, where digital moves fast and tools are scarce. Learning to do a lot with little: that is where the instinct for the essential comes from.",
        },
        {
          label: "Learning",
          title: "Code, then design",
          text: "Web development as a doorway: HTML, CSS, JavaScript, then React and Next.js. Quickly an obvious truth: product quality lives as much in the interface as in the code.",
        },
        {
          label: "Practice",
          title: "Products, hackathons, clients",
          text: "Student projects, e-commerce platforms, a hackathon, portfolios for professionals. Each project adds a constraint: conversion, accessibility, multilingual, performance.",
        },
        {
          label: "Today",
          title: "THE KRAFTER",
          text: "An independent practice that unites design and development under a single signature: design the system, then build it with precision.",
        },
      ],
    },
    approach: {
      index: "05",
      kicker: "Approach",
      title: "Design and development, one gesture",
      text: "I work in short loops: a design intention, a prototype, a component, a test on a real device. Moving back and forth between Figma and the code editor is deliberate: that is where the right details appear: a spacing, an animation speed, a state colour.",
      bullets: [
        "Design systems built alongside the components",
        "Typographic art direction, never a template",
        "Motion considered from the mockup stage (GSAP, anime.js, Three.js)",
        "Accessibility checks before delivery",
      ],
    },
    selected: {
      index: "08",
      kicker: "Selected projects",
      note: "Six documented case studies.",
    },
    cta: {
      title: "What next?",
      text: "The simplest next step is to talk about the project.",
    },
  },

  services: {
    morph: ["FRAME", "DRAW", "BUILD"],
    kicker: "Services",
    title: "Design and build",
    intro:
      "I work solo, directly with you. One contact for both design and development, which cuts the back-and-forth and keeps coherence all the way to launch.",
    listTitle: "Four areas of work",
    includesLabel: "What it includes",
    forWhomLabel: "Who it is for",
    processTitle: "The process",
    processNote:
      "Every engagement starts with a written framing. Scope, deliverables and schedule are agreed before we begin.",
    faqTitle: "Frequent questions",
    faq: [
      {
        q: "Do you work remotely?",
        a: "Yes. We work over video calls with written follow-ups. I am based in Cotonou and work with clients across time zones.",
      },
      {
        q: "How long does a project take?",
        a: "It depends on scope. An editorial showcase site is faster than a platform with authentication. The schedule is set after framing, not before.",
      },
      {
        q: "What is the budget?",
        a: "I do not publish a fixed price list: it depends on scope, number of screens and animation depth. Describe your need and you will get a clear proposal.",
      },
      {
        q: "Do you hand over the source code?",
        a: "Yes. The code is yours on delivery, along with launch and maintenance documentation.",
      },
    ],
    cta: {
      title: "A specific need?",
      text: "Explain the context, and I will tell you honestly whether I am the right person.",
    },
  },

  skills: {
    morph: ["LEARN", "ASSEMBLE", "SHIP"],
    kicker: "Skills",
    title: "The stack, without percentages",
    intro:
      "I do not show progress bars or “92 % level”: that means nothing. Below are the technologies I actually use, with the context in which I use them.",
    coreTitle: "Core craft",
    toolsTitle: "Tools and environment",
    usedHere: "Used on this site",
    toolsLabel: "tools",
    familiesLabel: "families",
    usedLabel: "used here",
    methodTitle: "Method",
    methodItems: [
      "Information architecture and wireframes",
      "Design systems and component libraries",
      "Web motion design (timelines, scroll-driven)",
      "Responsive integration and real-device testing",
      "Accessibility checks (keyboard, contrast, semantics)",
      "Performance and loading optimisation",
    ],
    honestNote:
      "Every line maps to real usage on my projects. The percentage levels shown elsewhere are a marketing fiction I leave to templates.",
    labTitle: "Exploring",
    labText:
      "Three.js and WebGL, asset generation, serverless architectures: used sparingly, when they add real value to the product.",
    related: {
      title: "See these skills at work",
      links: [
        {
          label: "The projects they built",
          text: "Twelve projects, six documented from problem to launch.",
          href: "/projets",
        },
        {
          label: "The services offered",
          text: "Frontend development, UI/UX design, digital products and e-commerce.",
          href: "/services",
        },
        {
          label: "The background and communities",
          text: "Education, hackathons and commitments, with no invented dates.",
          href: "/a-propos",
        },
      ],
    },
  },

  projects: {
    morph: ["DESIGN", "BUILD", "PROVE"],
    horizontal: {
      chapterTitle: "Six case studies, one single gesture",
      intro: "Scroll sideways",
      progress: "Chapter",
      hint: "Vertical scroll moves the projects along",
      all: "All projects",
    },
    kicker: "Projects",
    title: "Work",
    intro:
      "Projects designed and built by THE KRAFTER. The ones with a case study open in full; the others stay honest listing cards until their documentation is ready.",
    filterLabel: "Filter by nature",
    all: "All",
    roles: {
      design: "Design & development",
      development: "Development",
      designOnly: "Art direction",
    },
    emptyImage: "Visual not published",
    statuses: {
      completed: "Completed",
      "in-progress": "In progress",
      experimental: "Experimental",
      collaborative: "Collaborative",
      documenting: "Being documented",
    },
    caseStudy: {
      overview: "Overview",
      context: "Context",
      challenge: "Challenge",
      approach: "Approach",
      design: "Design",
      development: "Development",
      technical: "Technical details",
      results: "Result",
      resultsNone:
        "No public metric is published for this project. I do not publish numbers I cannot back up.",
      role: "Role",
      year: "Year",
      category: "Nature",
      stack: "Stack",
      index: "Project",
      next: "Next project",
      allCases: "All case studies",
      gallery: "Screens",
      live: "Visit site",
      livePending: "Link not published",
    },
  },

  blog: {
    morph: ["NOTE", "TRY", "PUBLISH"],
    kicker: "Journal",
    title: "Field notes",
    intro:
      "A journal about interface design, frontend and digital products. It is being prepared: no article is published yet.",
    emptyTitle: "No article published to date",
    emptyText:
      "I would rather offer an honest empty state than a fake publishing history. The first pieces will appear here once they are ready.",
    upcomingTitle: "Topics in preparation",
    upcomingNote: "Working titles, unpublished.",
    upcoming: [
      {
        title: "Why I don’t show skill percentages",
        topic: "Interface design",
      },
      {
        title: "Scroll-driven, without hijacking the scroll",
        topic: "Motion · GSAP",
      },
      {
        title: "Building an editorial type system for the web",
        topic: "Typography",
      },
    ],
    subscribeTitle: "Be notified on publication",
    subscribeText:
      "No newsletter is wired up. Send an email if you would like to be kept informed.",
    cta: "Email me",
  },

  gallery: {
    morph: ["LOOK", "KEEP", "SHOW"],
    index: "08",
    kicker: "Gallery",
    title: "What the images leave behind",
    intro:
      "Portraits, fieldwork sessions, brand visuals: everything the site does not show on the first screen, kept here in one place. Every image is a real file, captioned, in high resolution.",
    countLabel: "Images",
    filterLabel: "Filter by family",
    allLabel: "All",
    openLabel: "Enlarge",
    closeLabel: "Close the image",
    prevLabel: "Previous image",
    nextLabel: "Next image",
    note: "These images are working pieces, not decoration. No stock library, no generated visual.",
    cta: "Let’s work together",
  },

  contact: {
    morph: ["WRITE", "FRAME", "SHIP"],
    kicker: "Contact",
    title: "Let’s talk about it",
    intro:
      "Describe the context in a few lines. I reply within 48 business hours with a first honest read of what is realistic, even when the answer is no.",
    direct: "Direct",
    emailLabel: "Email",
    locationLabel: "Location",
    availabilityLabel: "Availability",
    availabilityValue: "Open to new projects",
    responseLabel: "Response time",
    responseValue: "48 business hours",
    form: {
      title: "Quick brief",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      projectType: "Project type",
      projectTypes: [
        "Editorial showcase site",
        "Digital product / application",
        "UI/UX redesign",
        "E-commerce",
        "Other",
      ],
      message: "Message",
      messagePlaceholder:
        "Context, goal, rough timeline… a few lines are enough.",
      submit: "Send the brief",
      sending: "Sending…",
      required: "Required field",
      invalidEmail: "Invalid email address",
      minMessage: "Describe the project in a few words (20 characters minimum).",
      errorTitle: "Sending not configured",
      errorText:
        "No sending service is connected to this portfolio. Your brief was not delivered.",
      fallbackTitle: "Two options work right now",
      fallbackMailto: "Open in my email app",
      fallbackCopy: "Copy the brief",
      copied: "Brief copied",
      successTitle: "Brief delivered",
      successText: "Thank you, I will get back to you within 48 business hours.",
      reset: "Write another message",
      privacy: "The details you enter are only used to answer your request.",
      notice:
        "No sending service is connected yet: if sending fails, a pre-filled email is one click away.",
    },
  },

  footer: {
    tagline: "Rosaire Kakpo’s personal studio. Design × Code × Impact.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    elsewhereTitle: "Elsewhere",
    emailTitle: "Write",
    rights: "All rights reserved.",
    builtWith: "Designed and built by THE KRAFTER",
    signature: "Create • Inspire • Impact",
    location: "Cotonou, Benin",
    themeNote: "Light mode by default, dark mode on demand.",
    statusLabel: "Status",
    statusValue: "Open for work",
    backTop: "Back to top",
  },

  assistant: {
    launcher: "Assistant",
    launcherLong: "Open the assistant",
    title: "KRAFTER / Guidance",
    subtitle: "Built-in assistant",
    engineNotice:
      "Pre-programmed assistant: no generative AI is connected to this portfolio. It answers from the site’s own content.",
    greeting:
      "Hello, I am THE KRAFTER assistant. I can point you to projects, services, skills or contact.",
    placeholder: "Ask a question…",
    send: "Send",
    newConversation: "New conversation",
    close: "Close the assistant",
    quickLabel: "Quick questions",
    suggestions: [
      "What are the recent projects?",
      "Which services do you offer?",
      "What is your technical stack?",
      "How can I get in touch?",
      "Are you available?",
    ],
    fallback:
      "I have no prepared answer for that question. I can guide you to projects, services, skills, the journal or contact, or you can write directly to kakporosaire953@gmail.com.",
    typing: "Assistant is typing",
    you: "You",
    navigate: "Go to",
    answerAbout:
      "Rosaire Kakpo, THE KRAFTER: frontend developer and UI/UX designer based in Cotonou. He designs visual systems and builds the interfaces that make them real.",
    answerProjects:
      "Three main projects: SkillBridge (connecting talent with opportunities), Campusly (academic platform for UAC) and Blue Inova. Also Apple Confidence, Tontine Chain and Synnova Tocloe’s portfolio.",
    answerSkills:
      "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, GSAP, Framer Motion, Firebase, Supabase, REST APIs, Git and Vercel. No percentages: each technology comes with the context where it is used.",
    answerServices:
      "Four services: frontend development, UI/UX design, digital products and e-commerce. Every engagement starts with written framing, then art direction, build and documented delivery.",
    answerContact:
      "The contact form works but no sending service is connected: the reliable fallback is email at kakporosaire953@gmail.com.",
    answerAvailability:
      "Available for remote work from Cotonou. Replies within 48 business hours.",
    answerBlog:
      "The journal is being prepared: no article is published yet. Three topics are announced on the Journal page.",
    answerDesign:
      "The art direction is editorial and architectural: one typeface, Manrope, supported by IBM Plex Mono for indices and annotations, a paper / navy / orange palette, generous negative space and orange used with intent.",
    answerMotion:
      "GSAP drives the timelines (hero, scroll reveals, pinned Design × Code section, Flip transitions), anime.js draws the SVG paths, Three.js animates the hero orbital scene.",
  },

  intro: {
    label: "THE KRAFTER introduction",
    void: "THE KRAFTER / DIGITAL CRAFT",
    skip: "Skip",
    brand: "Building the brand",
    person: "Rosaire Kakpo",
    loading: "Loading",
    place: "Cotonou, Benin",
  },

  a11y: {
    newTab: "opens a new tab",
    currentPage: "current page",
    themeToggle: "Change theme, currently",
    langToggle: "Change language, currently",
    decorative: "Decorative element",
    closeDialog: "Close the dialog",
    orbitCanvas: "Decorative 3D scene, no essential information",
    formError: "Form error",
    requiredMark: "required",
  },

  notFound: {
    code: "404",
    title: "This page does not exist",
    text: "The link may be old, or the page has moved. The portfolio is still here.",
    cta: "Back to home",
  },
};

export const dictionaries = { fr, en } as const;
export type Dictionary = typeof fr;
export type Locale = keyof typeof dictionaries;
