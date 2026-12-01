# robots.txt et sitemap.xml

---

## 1. `robots.txt`

URL : `https://kakpo-rosaire.vercel.app/robots.txt`. Généré par `krafter/app/robots.ts`.

### Contenu actuel

```
User-Agent: *
Allow: /
Disallow: /api/

User-Agent: Googlebot           Allow: /   Disallow: /api/
User-Agent: Google-Extended     Allow: /   Disallow: /api/
User-Agent: Bingbot             Allow: /   Disallow: /api/
User-Agent: DuckDuckBot         Allow: /   Disallow: /api/
User-Agent: OAI-SearchBot       Allow: /   Disallow: /api/
User-Agent: GPTBot              Allow: /   Disallow: /api/
User-Agent: ChatGPT-User        Allow: /   Disallow: /api/
User-Agent: PerplexityBot       Allow: /   Disallow: /api/
User-Agent: ClaudeBot           Allow: /   Disallow: /api/
User-Agent: Claude-SearchBot    Allow: /   Disallow: /api/
User-Agent: Applebot            Allow: /   Disallow: /api/
User-Agent: Applebot-Extended   Allow: /   Disallow: /api/
User-Agent: CCBot               Allow: /   Disallow: /api/

Host: https://kakpo-rosaire.vercel.app
Sitemap: https://kakpo-rosaire.vercel.app/sitemap.xml
```

### Décisions

| Règle | Raison |
| --- | --- |
| `Allow: /` pour tous | Rien à cacher : c'est un portfolio. |
| `Disallow: /api/` seulement | Dossier sans contenu public (le formulaire et l'assistant). Aucune page, aucune ressource de rendu. |
| `/`._next/**` jamais bloqué | Google a besoin du CSS et du JS pour rendre la page. Bloquer `_next` casse l'évaluation du rendu. |
| `/images/`, `/brand/`, `/projects/` jamais bloqués | Une image bloquée ne peut pas apparaître dans les résultats ni dans les aperçus. |
| Aucun `Disallow` sur une page du site | `robots.txt` n'est pas un outil de suppression : une page bloquée peut rester indexée sans description. Le `noindex` fait le travail. |
| `OAI-SearchBot` autorisé nommément | Robot de recherche de ChatGPT, distinct de `GPTBot` (entraînement). Les deux sont autorisés, la distinction est documentée. |
| `Host:` | Directive non standard, ignorée par Google, lue par certains robots. Inoffensive. |

### Ce que `robots.txt` ne fait pas

Il n'empêche pas l'indexation d'une URL déjà connue. Pour retirer une page, il faut un `noindex` (et une page accessible) ou un 404/410. C'est la règle appliquée partout dans ce dépôt.

---

## 2. `sitemap.xml`

URL : `https://kakpo-rosaire.vercel.app/sitemap.xml`. Généré par `krafter/app/sitemap.ts`.

### Les 12 URL listées

| URL | Priorité | Fréquence |
| --- | --- | --- |
| `https://kakpo-rosaire.vercel.app/` | 1.0 | monthly |
| `/a-propos/` | 0.9 | monthly |
| `/projets/` | 0.9 | monthly |
| `/services/` | 0.8 | monthly |
| `/competences/` | 0.7 | monthly |
| `/contact/` | 0.6 | monthly |
| `/projets/skillbridge/` | 0.7 | yearly |
| `/projets/campusly/` | 0.7 | yearly |
| `/projets/blue-inova/` | 0.7 | yearly |
| `/projets/apple-confidence/` | 0.7 | yearly |
| `/projets/tontine-chain/` | 0.7 | yearly |
| `/projets/portfolio-synnova/` | 0.7 | yearly |

### Règles respectées

| Règle | Application |
| --- | --- |
| Uniquement des URL canoniques | Construites par `sitePage()`, donc identiques au `link rel="canonical"` de chaque page, slash final compris. |
| Aucune URL qui redirige | `/a-propos` (sans slash) n'apparaît jamais : seule `/a-propos/` est listée. |
| Aucune page `noindex` | `/blog/` est exclue tant qu'aucun article n'est publié. |
| Aucune page 404 | `404.html` n'est pas listée. |
| Aucune URL vide | Le journal était listé alors qu'il ne contient rien : retiré. |
| Aucune URL obsolète | Aucune ancienne adresse GitHub Pages, aucun `/Portfolio/…`. |
| `lastmod` honnête | Une seule date, `2026-10-26`, mise à jour à la main dans `SITE_UPDATED` quand le contenu change. Pas de `new Date()` : une date qui change à chaque build est une date que les moteurs apprennent à ignorer. |

### Ce qui n'est pas dans le sitemap

| Absent | Raison |
| --- | --- |
| `/blog/` | `noindex, follow`, aucun article |
| `404` | Page d'erreur |
| `/Portfolio/**` | Redirections |
| `/merci`, `/confirmation` | N'existent pas |
| Captures, images | Le sitemap d'images n'apporterait rien ici : peu d'images, et elles sont déjà dans le HTML |

### Mise à jour

Dans `krafter/lib/seo.ts` :

```ts
export const SITE_UPDATED = "2026-10-26";
```

À changer dès qu'un texte est modifié, un projet ajouté ou un article publié. Une nouvelle étude de cas apparaît automatiquement : le sitemap itère sur `projects`.

---

## 3. Contrôle après déploiement

```bash
curl -s https://kakpo-rosaire.vercel.app/robots.txt
curl -s https://kakpo-rosaire.vercel.app/sitemap.xml | grep -o "<loc>[^<]*</loc>"
```

Les 12 URL doivent correspondre exactement aux canoniques des pages. Toute divergence est un défaut à corriger avant de soumettre le sitemap en Search Console.
