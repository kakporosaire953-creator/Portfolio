# GEO : être compris et cité correctement par les moteurs de réponse

GEO (Generative Engine Optimization) ne consiste pas à plaire à un modèle : cela consiste à rendre une identité **citable sans déformation**. Trois conditions : une réponse explicite, des sources cohérentes, un accès technique autorisé.

Aucune promesse de citation dans ChatGPT, Perplexity, Claude ou les aperçus IA de Google n'est faite ici. Personne ne peut la garantir.

---

## 1. Bloc de réponse directe

Premier bloc après l'en-tête de `/a-propos/`, avant toute histoire :

```
EN UNE PHRASE
Qui est Rosaire Kakpo ?

Rosaire Kakpo, connu sous le nom THE KRAFTER, est un développeur frontend et
designer UI/UX basé au Bénin. Il conçoit et développe des interfaces web en
React et Next.js, étudie à l'Institut Universitaire Les Cours Sonou (deuxième
année) et en anglais à la FLLAC (deuxième année), et participe à des
communautés tech et à des hackathons.

NOM COMPLET   Rosaire Kakpo
IDENTITÉ      THE KRAFTER
MÉTIER        Frontend Developer × UI/UX Designer
BASÉ À        Cotonou, Bénin
```

Propriétés qui rendent ce bloc citable :

- Il commence par la question, en `h2`, avec le nom exact.
- La réponse est une phrase complète et autonome, compréhensible hors contexte.
- Les faits clés sont repris en liste de définitions : un modèle extractif n'a rien à recomposer.
- Il est visible sans clic, sans accordéon, sans JavaScript.
- Il ne contient aucun superlatif, donc rien à nuancer.
- Il est identique, mot pour mot, à la `description` de la `Person` dans le JSON-LD (source : `SITE_IDENTITY_FR`).

---

## 2. Questions et réponses

Cinq questions courtes en bas de la page À propos, en `h3`, suivies d'un paragraphe :

| Question | Réponse, en substance |
| --- | --- |
| Que fait Rosaire Kakpo ? | Conçoit et développe des sites et produits web : architecture de l'information, direction artistique, composants React typés, animations GSAP, intégration responsive. |
| Quelles sont ses spécialités ? | Frontend (React, Next.js, TypeScript), design d'interface et de systèmes visuels, création de contenu tech. Il ne se présente ni comme fullstack ni comme expert d'un service qu'il ne pratique pas. |
| Quels projets a-t-il réalisés ? | Six études de cas complètes, six fiches encore en documentation. |
| Quelles communautés et quels hackathons ? | The InnerBuild (3e puis 2e), Excellence Team, Lynus Labo, MIABE (8e en équipe), Arduino Days 2026, Cursor Hackathon 2026, piscine Epitech 2026. |
| Comment le contacter ? | E-mail direct, formulaire, réponse sous 48 h ouvrées. |

La FAQ n'existe que sur cette page. Aucune autre page n'a été transformée en FAQ : c'est un choix, pas un oubli.

---

## 3. Documentation de première main

Les études de cas suivent toutes la même trame, ce qui les rend faciles à citer et impossibles à confondre avec un argumentaire :

```
Vue d'ensemble · Contexte · Enjeu · Approche · Design · Développement
Détails techniques · Résultat
```

Chaque section répond à une question distincte :

| Section | Ce qu'elle établit |
| --- | --- |
| Vue d'ensemble | Le problème traité |
| Contexte | Le public et l'environnement |
| Enjeu | La contrainte réelle |
| Approche | Les décisions, dans l'ordre |
| Design | Les choix visuels et leur raison |
| Développement | L'architecture frontend, les technologies |
| Détails techniques | Un tableau de faits vérifiables |
| Résultat | Ce qui a été livré, sans chiffre inventé |

Les sections où une information manque le disent : « Captures non publiées pour ce projet. Les sections Design et Développement décrivent la démarche et la stack, pas des fonctionnalités non documentées. » C'est ce genre de phrase qui empêche une IA de combler un vide par une invention.

---

## 4. Accès des robots

`robots.txt` nomme explicitement les robots, pour qu'aucune ambiguïté n'existe côté hébergeur :

```
User-Agent: OAI-SearchBot     → Allow: /   Disallow: /api/
User-Agent: GPTBot            → Allow: /   Disallow: /api/
User-Agent: ChatGPT-User      → Allow: /   Disallow: /api/
User-Agent: PerplexityBot     → Allow: /   Disallow: /api/
User-Agent: ClaudeBot         → Allow: /   Disallow: /api/
User-Agent: Claude-SearchBot  → Allow: /   Disallow: /api/
User-Agent: Applebot          → Allow: /   Disallow: /api/
User-Agent: Applebot-Extended → Allow: /   Disallow: /api/
User-Agent: CCBot             → Allow: /   Disallow: /api/
User-Agent: Googlebot, Google-Extended, Bingbot, DuckDuckBot → Allow: /
```

Distinction importante, souvent confondue :

- **OAI-SearchBot** : robot d'indexation pour la recherche ChatGPT. C'est celui qui compte pour être trouvé.
- **GPTBot** : collecte de données d'entraînement. Distinct, et autorisé ici aussi.

Aucun blocage de type pare-feu applicatif, challenge JavaScript ou protection anti-bot n'est en place sur le site. Le contenu est dans le HTML servi, pas derrière un rendu client.

---

## 5. `llms.txt`

Fichier de 47 lignes, à la racine : `https://kakpo-rosaire.vercel.app/llms.txt`.

Contenu : identité en huit lignes, six pages principales, six études de cas, et une section « Notes on accuracy » qui énonce ce qui **n'est pas** publié (aucun score, aucun nombre de clients, aucun témoignage, aucun prix non vérifié), et qui précise qu'Epitech est une expérience et non une inscription universitaire.

Ce qu'il n'est pas :

- pas un substitut au HTML : les pages restent la source ;
- pas un substitut au sitemap : il est déclaré à part ;
- pas un substitut au balisage : le JSON-LD reste complet ;
- pas une exigence de Google : aucun moteur ne le requiert aujourd'hui.

Il est servi en `text/plain` par un en-tête ajouté dans `vercel.json`.

---

## 6. Cohérence entre les sources

| Source | Contrôlée | État |
| --- | --- | --- |
| Site Vercel | oui | Identité, rôle, ville, formation, communautés, limites : cohérents |
| JSON-LD | oui | Reprend la même identité, une seule fois |
| `llms.txt` | oui | Mêmes faits, mêmes limites |
| README du dépôt | oui | Mêmes faits |
| GitHub (profil et dépôt) | oui | **À aligner** : bio et champ « Website » |
| LinkedIn | oui | **À aligner** : titre et formation |
| Ancien site GitHub Pages | oui | Retiré de l'index, plus de version concurrente |

Une divergence entre deux sources contrôlées est le premier facteur d'erreur dans une réponse générée. C'est pour cela que l'ancien site devait disparaître : deux versions de la même biographie, c'est deux vérités possibles.

---

## 7. Ce qui reste hors de portée

- La décision d'un moteur de citer ou non une page.
- Le délai de réindexation.
- Le contenu des réponses générées, qui peut combiner plusieurs sources et se tromper.
- Les profils tiers, qui peuvent publier une information inexacte sans que le site puisse la corriger.

Ce qui est sous contrôle a été fait : une phrase claire, des faits vérifiables, aucun superlatif, aucun chiffre non sourcé, un accès ouvert, des sources alignées.
