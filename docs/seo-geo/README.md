# SEO, GEO et identité numérique : livrables

Lot livré en octobre 2026 sur la branche `arena/f94499c2-portfolio`, fusionné dans `main`.

Rappel du cadre : **aucune refonte visuelle**. Le design system, les animations, la navigation, les thèmes et l'architecture des pages sont inchangés. Les seules modifications visibles sont deux corrections demandées par l'audit (une espace réelle dans le titre principal, un titre dupliqué retiré sur mobile) et trois blocs de contenu ajoutés à la page À propos.

---

## Les 14 livrables

| # | Livrable | Où |
| --- | --- | --- |
| 1 | Audit SEO complet (source et site en production) | [`01-audit-seo.md`](01-audit-seo.md) |
| 2 | Identité numérique officielle, une seule histoire | [`02-identite-numerique.md`](02-identite-numerique.md) |
| 3 | Nettoyage du contenu et réputation, inventaire des URL | [`03-nettoyage-reputation.md`](03-nettoyage-reputation.md) |
| 4 | Ancien site GitHub Pages : inventaire et dépublication | [`04-legacy-github-pages.md`](04-legacy-github-pages.md) et [`../../legacy-pages/README.md`](../../legacy-pages/README.md) |
| 5 | SEO avancé : titres, descriptions, mots clés | [`05-titres-descriptions.md`](05-titres-descriptions.md) |
| 6 | HTML sémantique, titres, contenu lisible | [`06-html-semantique.md`](06-html-semantique.md) |
| 7 | Données structurées schema.org | [`07-schema-jsonld.md`](07-schema-jsonld.md) |
| 8 | GEO : être compris et cité correctement | [`08-geo-optimisation.md`](08-geo-optimisation.md) |
| 9 | Multilingue : état réel, décision, chemin | [`09-multilingue.md`](09-multilingue.md) |
| 10 | `robots.txt` et `sitemap.xml` | [`10-robots-sitemap.md`](10-robots-sitemap.md) |
| 11 | Technique et performance | [`11-technique-performance.md`](11-technique-performance.md) |
| 12 | Search Console et Bing Webmaster Tools | [`12-monitoring-search-console-bing.md`](12-monitoring-search-console-bing.md) |
| 13 | Checklist suppressions et migration | [`13-checklist-suppressions-migration.md`](13-checklist-suppressions-migration.md) |
| 14 | Contrôles après mise en œuvre | [`14-controles-apres-mise-en-oeuvre.md`](14-controles-apres-mise-en-oeuvre.md) |

---

## Ce qui a été exécuté, et ce qui reste à faire par le propriétaire

### Exécuté dans le dépôt

- Métadonnées uniques par page, centrées sur le nom et l'intention Bénin.
- Canoniques dans la forme réellement servie (slash final), partout : pages, sitemap, fil d'Ariane, JSON-LD.
- Réponse directe « Qui est Rosaire Kakpo ? » visible en haut de la page À propos.
- Cinq questions courtes, `FAQPage` construit depuis le texte affiché.
- `Person` et `WebSite` décrits une fois, `ProfilePage` seulement sur sa page.
- `ItemList` sur les projets, `CreativeWork` sur les études de cas.
- `robots.txt` nommant les robots de recherche et d'IA, dont `OAI-SearchBot`.
- Sitemap limité aux 12 URL canoniques indexables, blog retiré.
- Blog en `noindex, follow` tant qu'aucun article n'existe.
- Page 404 avec ses propres métadonnées `noindex`.
- Un `h1` par page, aucun titre dupliqué, nom complet lisible.
- `llms.txt` de 47 lignes, honnête sur ce qui n'est pas publié.
- Page `noindex` de renvoi à la racine du dépôt, inventaire des 18 anciennes URL.
- Portrait du hero servi en 720 px aux mobiles, préchargements des captures réduits.

### À faire par le propriétaire (aucun code ne peut le faire)

1. **GitHub, Settings, Pages, Source = None** : extinction de l'ancien site. C'est l'action décisive.
2. **GitHub, champ « Website »** : le pointer vers `https://kakpo-rosaire.vercel.app/`.
3. **Search Console** : vérifier la propriété, soumettre le sitemap, inspecter et demander l'indexation de l'accueil et de la page À propos.
4. **Bing Webmaster Tools** : vérifier, soumettre le sitemap.
5. **Alignement des profils** : bio GitHub et titre LinkedIn, sur la base de `02-identite-numerique.md`.
6. **Validation externe** du balisage : `validator.schema.org` et « Résultats enrichis » de la Search Console, une fois le déploiement en ligne.

---

## Ce qui n'est pas promis

Aucun classement, aucune citation dans un moteur de réponse, aucun délai d'indexation, aucun score Core Web Vitals. Voir le détail dans `12-monitoring-search-console-bing.md` et `08-geo-optimisation.md`.

## Ce qui n'a volontairement pas été fait

- Aucune URL `/en/` fabriquée, aucun `hreflang` déclaré vers une page qui n'existe pas (`09-multilingue.md`).
- Aucun profil inventé dans `sameAs`.
- Aucun témoignage, aucun chiffre client, aucune certification ajoutés.
- Aucune page créée pour répéter un mot clé.
- Aucun contenu de remplacement inventé lors du nettoyage : il n'y avait rien à retirer.
- Aucun site tiers modifié.
- Aucune suppression des portraits et captures JPEG inutilisés : la question est posée, pas tranchée unilatéralement.
