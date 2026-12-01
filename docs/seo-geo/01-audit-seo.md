# Audit SEO, GEO et identité numérique

Date de l'audit : 26 octobre 2026
Périmètre : code source du dépôt `kakporosaire953-creator/Portfolio` (branche `main`, commit `559b107`) et site en production `https://kakpo-rosaire.vercel.app/`.
Méthode : lecture du code, export statique réellement généré (`npm run build:export`, 19 pages), rendu DOM sous Chromium sans JavaScript bloqué, requêtes HTTP sur la production, API GitHub pour l'état de GitHub Pages.

Ce document sépare ce qui allait déjà bien de ce qui manquait réellement. Plusieurs points de la demande initiale étaient **déjà en place** : ils sont listés comme tels, pas comme des manques.

---

## 1. Ce qui était déjà correct avant l'intervention

| Point | État constaté |
| --- | --- |
| Fabrique de métadonnées | `pageMetadata()` centralisait déjà titre, description, canonique, Open Graph et Twitter, donc aucune page ne pouvait oublier l'un des quatre. |
| URL canoniques | Présentes sur toutes les pages, absolues, cohérentes avec le domaine. |
| Open Graph et Twitter | `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:site_name`, `og:locale`, `twitter:card` toutes renseignées. |
| `robots.txt` et `sitemap.xml` | Générés par `app/robots.ts` et `app/sitemap.ts`, contenus corrects et sans blocage du CSS, du JS ni des images. |
| Rendu côté serveur | Le HTML exporté contient le texte principal, les titres et les liens. Aucun contenu essentiel ne dépend du JavaScript. |
| Accessibilité de base | Lien d'évitement, `main` avec `tabindex`, thème clair par défaut, `prefers-reduced-motion` respecté, contrastes élevés. |
| Balisage | `main`, `section`, `article`, `nav`, `footer` déjà utilisés, pas de mise en page en `div` seule. |
| Images | Un `alt` réel sur chaque image porteuse de sens, dimensions déclarées, formats WebP pour les captures de projets. |
| Absence de contenu inventé | Aucun témoignage, aucun pourcentage de compétence, aucune date de diplôme non confirmée, aucun chiffre client. |
| Absence de trafic artificiel | Pas de page satellite, pas de texte caché, pas de remplissage de mots clés. |

---

## 2. Erreurs techniques constatées et corrigées

| # | Problème | Impact | Correction |
| --- | --- | --- | --- |
| 1 | La canonique et l'`og:url` pointaient vers `/a-propos` alors que l'export statique sert `/a-propos/` et redirige la forme sans slash en 308. | La canonique désignait une URL qui redirige, ce qui peut faire ignorer la déclaration. | `sitePage()` construit désormais toute URL absolue dans la forme servie (slash final). Sitemap, fil d'Ariane, `og:url`, canoniques et JSON-LD utilisent la même fonction. |
| 2 | La page 404 était un composant client sans métadonnées propres : elle héritait du titre et de la description de l'accueil, avec `index, follow`. | Une page d'erreur pouvait être lue comme une copie pauvre de l'accueil. | `app/not-found.tsx` est devenu un composant serveur avec `noindex, follow`, son propre titre, sa propre description, et aucune canonique (une erreur n'est l'adresse de remplacement de rien). La partie interactive est isolée dans `components/pages/NotFoundView.tsx`. |
| 3 | Le `ProfilePage` était déclaré dans le graphe global injecté sur toutes les pages. | Le même `ProfilePage` revendiquait 8 URL différentes, ce que Google signale comme un balisage incohérent. | Le graphe global ne contient plus que `Person` et `WebSite`. `ProfilePage` n'existe que sur `/a-propos/` et référence la personne par son `@id`. |
| 4 | La `Person` était décrite deux fois (graphe global et `ProfilePage`), avec deux textes légèrement différents. | Deux versions de la même entité. | Une seule description, dans le graphe global. Toute autre page référence `@id`. |
| 5 | Le H1 du hero était lu `ROSAIREKAKPO.` par les lecteurs d'écran et les robots, à cause d'un `display: grid` qui supprimait l'espace entre les deux lignes. | Le nom exact, cible principale, était mal décodé. | `display: block` plus une espace réelle entre les deux masques : le texte devient `ROSAIRE KAKPO.`, sans aucun changement visuel. |
| 6 | Sur mobile, la section « Design × Code » produisait un second `h2` identique et un `h3` « Guidance » appartenant à un panneau fermé. | Titres dupliqués et titre hors contexte dans le plan du document. | Le titre du bloc collant reste le seul `h2`, la version mobile ne le répète plus, l'introduction du bloc desktop est marquée décorative, le titre du panneau d'assistance est devenu un `span` nommant la boîte de dialogue par `aria-labelledby`. |
| 7 | Le titre « KRAFTER / Guidance » du panneau d'assistance figurait dans le plan de **toutes** les pages alors que le panneau est fermé et `inert`. | Un `h2` fantôme sur chaque page. | Voir ci-dessus. |
| 8 | Sur la page À propos, la question « Qui est Rosaire Kakpo ? » existait deux fois : en `h2` dans le bloc de réponse et en `h3` dans la FAQ. | Titre dupliqué. | La question n'est posée qu'une fois, en `h2` ; la FAQ garde cinq questions complémentaires. |
| 9 | `/blog/` figurait dans le sitemap alors qu'aucun article n'est publié. | Invitation à indexer une page vide. | Retirée du sitemap et passée en `noindex, follow` tant qu'aucun article n'existe. Elle reste atteignable depuis la navigation. |
| 10 | Les années apparaissaient deux fois sur l'expérience (nom « Arduino Days 2026 » plus un badge « 2026 »). | Bruit de lecture, pas de valeur ajoutée. | L'année n'est affichée en badge que si le nom ne la contient pas déjà. |
| 11 | Le portrait du hero servait le fichier 1254 px aux mobiles. | Poids inutile sur le LCP, qui est justement cette image. | `srcSet` 720 / 1254 avec `sizes` : le mobile télécharge 55 Ko au lieu de 99 Ko. `portrait-hero-720.jpg` existait déjà mais n'était pas branché. |
| 12 | Les quatre captures de projets étaient toutes préchargées en `eager` sur l'accueil, dont trois hors écran. | 4 requêtes concurrentes avec le LCP. | Seule la carte qui fait face au visiteur est chargée en `eager` ; les autres sont en `lazy`. |

---

## 3. Manques réels et ce qui a été ajouté

| # | Manque | Correction |
| --- | --- | --- |
| 1 | Aucune réponse directe à la question « Qui est Rosaire Kakpo ? ». La page racontait une histoire, elle n'énonçait pas l'identité en une phrase. | Bloc de réponse en haut de `/a-propos/` : une phrase complète plus quatre faits (nom, identité, métier, ville), visibles sans interaction. |
| 2 | Aucune structure question / réponse. | Section de cinq questions courtes en `h3`, avec des réponses factuelles. Pas de FAQ sur les autres pages : une seule page de réponses suffit. |
| 3 | Aucun `FAQPage`. | `aboutFaqGraph()` construit le balisage depuis les mêmes données que le texte affiché. Un contrôle automatique compare les deux : toute réponse absente du HTML visible fait échouer la vérification. |
| 4 | Aucune liste structurée des projets. | `ItemList` sur `/projets/` : douze entrées, URL renseignée uniquement pour les six projets réellement documentés. |
| 5 | Les études de cas n'étaient pas décrites comme des œuvres. | `CreativeWork` sur chaque étude de cas, avec auteur (`Person` du graphe), contributeur quand le travail est collectif, technologies réellement utilisées, année et URL. |
| 6 | `robots.txt` ne nommait aucun robot. | Liste explicite : Googlebot, Bingbot, DuckDuckBot, Applebot, **OAI-SearchBot**, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, CCBot. Seul `/api/` est exclu. |
| 7 | Aucun fichier de navigation lisible par les moteurs de réponse. | `llms.txt` de 47 lignes : identité, six pages, six études de cas, et une section qui dit ce qui n'est **pas** publié. Il est présenté comme une aide facultative, pas comme un substitut au HTML, au sitemap ou au balisage. |
| 8 | Aucune directive de prévisualisation. | `max-image-preview:large` et `max-snippet:-1` sur toutes les pages indexables. |
| 9 | Aucune liaison interne contextuelle depuis les compétences. | Trois liens rédigés en phrases vers projets, services et parcours. |
| 10 | Aucune traçabilité de la migration GitHub Pages. | `index.html` à la racine (avis `noindex`), `legacy-pages/README.md` (inventaire des 18 anciennes URL), section dédiée dans le README. |

---

## 4. Lacunes de contenu signalées mais **non** comblées (choix assumé)

Ces manques sont réels mais leur correction demanderait soit une information que je n'ai pas, soit une fabrication. Ils sont donc documentés, pas inventés.

| Lacune | Pourquoi ce n'est pas comblé |
| --- | --- |
| Aucun article de journal | Écrire un article pour remplir la page serait du contenu de remplissage. La page reste en `noindex` et hors sitemap jusqu'au premier vrai article. |
| Aucune capture pour SkillBridge, Campusly (vue secondaire), Blue Inova | Les images ne sont pas fournies. La page le dit explicitement au lieu de dessiner une fausse interface. |
| Aucune date de diplôme, de mention, de certification | Non communiquées et non vérifiables. Les deux formations sont décrites comme « en cours, deuxième année ». |
| Liens de démonstration pour la plupart des projets | Aucune URL publique confirmée. `sameAs` et `CreativeWork.url` ne se remplissent que si le lien existe. |
| Profils LinkedIn, Behance, Dribbble dans `sameAs` | Je n'ai pas d'URL vérifiée pour ces profils. `sameAs` ne contient aujourd'hui que le GitHub confirmé. Une URL inventée affaiblit l'entité au lieu de la renforcer. |
| Version anglaise indexable séparément | Traitée au point 9 du rapport : la bascule FR/EN est côté client sur une URL unique, et fabriquer des URL `/en/` sans contenu serveur produirait des doublons. Décision documentée, pas contournée. |

---

## 5. Pages obsolètes et contenu à retirer

| URL | Nature | Sort proposé |
| --- | --- | --- |
| `https://kakporosaire953-creator.github.io/Portfolio/` et ses 17 sous-pages | Ancien site statique GitHub Pages, encore publié, sans `noindex` avant cette intervention | `noindex` immédiat, puis 404 par désactivation de la source Pages. Inventaire complet dans `legacy-pages/README.md`. |
| `/blog/` du site actuel | Page vide de tout article | Conservée, `noindex, follow`, hors sitemap. |
| Ancien export `/Portfolio/**` du domaine Vercel | Doublons d'URL de l'époque GitHub Pages | Redirection 301 réelle dans `vercel.json`, plus des stubs de secours générés au build. |

Aucune page du site actuel ne porte de contenu personnel, religieux ou communautaire sans rapport avec l'activité professionnelle : la recherche menée sur l'ensemble du code (textes, traductions, métadonnées, noms de fichiers, `alt`, données) ne renvoie aucun résultat. Le détail est dans `03-nettoyage-reputation.md`.

---

## 6. Priorités

**Priorité 1, corrigé dans cette intervention**
1. Canoniques dans la forme réellement servie.
2. Métadonnées propres de la page 404, `noindex`.
3. Un seul `h1` par page, aucun titre dupliqué, nom complet lisible dans le H1.
4. `ProfilePage` et `Person` déclarés une seule fois.
5. Réponse directe « Qui est Rosaire Kakpo ? » visible.
6. `robots.txt` nommant les robots, dont OAI-SearchBot.
7. Sitemap limité aux URL canoniques indexables.
8. `noindex` sur l'ancienne page GitHub Pages.

**Priorité 2, corrigé dans cette intervention**
9. `FAQPage`, `ItemList`, `CreativeWork` cohérents avec le texte affiché.
10. Titres et descriptions uniques, centrés sur le nom et l'intention Bénin.
11. `llms.txt`.
12. LCP mobile ramené au fichier 720 px, préchargements des captures réduits.
13. Liens internes contextuels.

**Priorité 3, à faire par le propriétaire (aucun code ne peut le faire)**
14. Désactiver GitHub Pages (Settings, Source = None).
15. Mettre à jour le champ « Website » du dépôt vers le domaine Vercel.
16. Vérifier la Search Console et Bing Webmaster Tools, soumettre le sitemap.
17. Demander le retrait des anciennes URL si un résultat persiste.

Détail : `12-monitoring-search-console-bing.md` et `13-checklist-suppressions-migration.md`.
