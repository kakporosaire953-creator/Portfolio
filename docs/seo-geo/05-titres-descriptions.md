# Titres et descriptions, page par page

Toutes les valeurs proviennent de `krafter/data/translations.ts` (bloc `meta`) et sont injectées par `pageMetadata()` dans `krafter/lib/seo.ts`. Vérification : `grep -o "<title>[^<]*" krafter/out/**/index.html`.

Les cinq formulations demandées dans le brief sont reprises **mot pour mot**.

---

## 1. Français (langue servie par défaut, `lang="fr"`)

| Page | Titre | Long. | Description | Long. |
| --- | --- | --- | --- | --- |
| Accueil `/` | Rosaire Kakpo — Développeur Frontend & UI/UX Designer au Bénin \| THE KRAFTER | 76 | Découvrez Rosaire Kakpo, développeur Frontend et designer UI/UX basé au Bénin. Explorez ses projets web, ses interfaces React et Next.js, son approche design et ses expériences numériques. | 188 |
| À propos `/a-propos/` | À propos de Rosaire Kakpo — Parcours, Frontend & UI/UX \| THE KRAFTER | 68 | Qui est Rosaire Kakpo ? Développeur frontend et designer UI/UX au Bénin, étudiant aux Cours Sonou et à la FLLAC, membre de The InnerBuild et Lynus Labo. | 152 |
| Projets `/projets/` | Projets web de Rosaire Kakpo — Frontend, UI/UX et expériences numériques | 72 | Douze projets de Rosaire Kakpo, dont six études de cas détaillées : SkillBridge, Campusly, Blue Inova, Apple Confidence, Tontine Chain et Portfolio Synnova. | 156 |
| Compétences `/competences/` | Compétences Frontend & UI/UX — React, Next.js, TypeScript \| Rosaire Kakpo | 73 | Les outils que Rosaire Kakpo utilise vraiment : HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind, GSAP, Three.js, Firebase. Aucun pourcentage inventé. | 161 |
| Services `/services/` | Services Frontend Development & UI/UX Design \| Rosaire Kakpo | 60 | Quatre services concrets : développement frontend React et Next.js, UI/UX design, produits numériques et e-commerce. Une méthode en quatre étapes. | 146 |
| Contact `/contact/` | Contacter Rosaire Kakpo — développeur frontend au Bénin | 55 | Un site à concevoir ou une interface à repenser ? Écrivez à Rosaire Kakpo : formulaire de contact, e-mail direct, réponse sous 48 h ouvrées. | 140 |
| Journal `/blog/` | Journal — notes de design et de code \| Rosaire Kakpo | 52 | Le journal de THE KRAFTER : notes sur le design, le code et les produits numériques. Aucun article n'est publié à ce jour, cet espace est en préparation. | 153 |
| 404 | Page introuvable · THE KRAFTER | 30 | Cette page n'existe pas ou a été déplacée. | 42 |

## 2. Anglais (même URL, contenu traduit côté client)

| Page | Titre | Long. |
| --- | --- | --- |
| Accueil | Rosaire Kakpo — Frontend Developer & UI/UX Designer in Benin \| THE KRAFTER | 74 |
| À propos | About Rosaire Kakpo — Background, Frontend & UI/UX \| THE KRAFTER | 64 |
| Projets | Web projects by Rosaire Kakpo — Frontend, UI/UX and digital experiences | 71 |
| Compétences | Frontend & UI/UX skills — React, Next.js, TypeScript \| Rosaire Kakpo | 68 |
| Services | Frontend Development & UI/UX Design Services \| Rosaire Kakpo | 60 |
| Contact | Contact · THE KRAFTER | 21 |
| Journal | Journal — design and code notes \| Rosaire Kakpo | 47 |

---

## 3. Note d'honnêteté sur la longueur

Deux titres dépassent 70 caractères : l'accueil (76) et les compétences (73). Ils sont **conservés tels que demandés dans le brief**, mot pour mot. Google peut tronquer l'affichage selon la largeur de l'écran : la partie coupée est « | THE KRAFTER », jamais le nom ni le métier, qui sont placés en tête. Si le propriétaire préfère un affichage complet, il suffit de retirer le suffixe de marque sur ces deux pages.

La description d'accueil fait 188 caractères (le brief la demandait mot pour mot). Elle sera probablement tronquée à l'affichage ; la phrase utile (« Découvrez Rosaire Kakpo, développeur Frontend et designer UI/UX basé au Bénin ») tient dans les 78 premiers caractères, donc avant la coupure.

Toutes les autres descriptions sont sous 160 caractères.

---

## 4. Logique de mots clés

Aucune page n'existe pour un mot clé. Les expressions apparaissent dans des phrases qui ont un sens, réparties naturellement :

| Intention | Où elle est traitée |
| --- | --- |
| Identité : « Rosaire Kakpo », « THE KRAFTER » | Toutes les pages, titre et corps, `Person.name`, `alternateName` |
| Métier au Bénin : développeur frontend Bénin, développeur React Bénin, développeur Next.js Cotonou, UI/UX designer Bénin | Accueil (titre, description, texte), page Services, page Compétences |
| Développeur créatif : creative developer Bénin | Accueil (`keywords`), page Services |
| International : frontend developer Africa | Accueil (description anglaise, `keywords`) |
| Projets : portfolio développeur Bénin, SkillBridge, Campusly, Aura, Contravo, projets numériques africains | Page Projets (titres des cartes, descriptions), études de cas |
| Preuve : études de cas, parcours, communautés, hackathons | Page À propos, page Projets |
| Passage à l'acte : contacter un développeur frontend | Page Contact, bandeau de contact présent sur chaque page |

Aucune répétition forcée, aucun paragraphe de mots clés, aucune page dédiée à une expression. Les balises `keywords` restent renseignées par hygiène, même si Google ne les utilise plus.
