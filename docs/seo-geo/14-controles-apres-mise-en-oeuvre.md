# Contrôles après mise en œuvre

Tout ce qui suit a été **exécuté** avant de livrer. Les résultats sont reportés tels quels, y compris ce qui reste imparfait.

Commandes de référence :

```bash
cd krafter
npx tsc --noEmit
npm ci
rm -rf .next out && npm run build:export
```

---

## 1. Compilation TypeScript

| Contrôle | Résultat |
| --- | --- |
| `npx tsc --noEmit` | **0 erreur**, code de sortie 0 |
| Exécuté après chaque modification de `lib/seo.ts`, des pages et des composants | oui |

---

## 2. Build de production

| Contrôle | Résultat |
| --- | --- |
| `npm run build:export` | code de sortie 0 |
| Pages générées | 19, dont 15 fichiers HTML publics |
| Études de cas générées | 6 (`skillbridge`, `campusly`, `blue-inova`, `apple-confidence`, `tontine-chain`, `portfolio-synnova`) |
| Fichiers produits | `robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.webmanifest`, icônes, `out/Portfolio/**` (13 renvois) |
| Premier chargement JS | 103 Ko partagés, 197 à 219 Ko par page selon la route |
| Avertissement de build | aucun |

---

## 3. Métadonnées, page par page

| Page | `h1` | Titre | Canonique | Robots |
| --- | --- | --- | --- | --- |
| `/` | 1 | 80 car. | `…vercel.app/` | `index, follow, max-image-preview:large, max-snippet:-1` |
| `/a-propos/` | 1 | 72 car. | `…/a-propos/` | idem |
| `/projets/` | 1 | 72 car. | `…/projets/` | idem |
| `/projets/{slug}/` (×6) | 1 | propre à chaque projet | `…/projets/{slug}/` | idem |
| `/services/` | 1 | 64 car. | `…/services/` | idem |
| `/competences/` | 1 | 77 car. | `…/competences/` | idem |
| `/contact/` | 1 | 55 car. | `…/contact/` | idem |
| `/blog/` | 1 | 52 car. | `…/blog/` | `noindex, follow` |
| 404 | 1 | « Page introuvable · THE KRAFTER » | aucune | `noindex` |

Toutes les canoniques finissent par un slash, forme réellement servie par l'export.

---

## 4. JSON-LD

| Contrôle | Résultat |
| --- | --- |
| Blocs JSON parsables | 15/15 pages, **0 bloc invalide** |
| Types par page | `Person` + `WebSite` partout ; `BreadcrumbList` sur toutes les pages internes ; `ProfilePage` + `FAQPage` sur `/a-propos/` ; `ItemList` sur `/projets/` ; `CreativeWork` sur les 6 études de cas |
| `FAQPage` vs texte visible | 5 questions, 5 réponses, **0 écart** avec le HTML affiché |
| URL dans le balisage | toutes dans la forme servie avec slash final |
| `sameAs` | 1 URL, GitHub, seule confirmée |

---

## 5. Cohérence sitemap / canoniques

| Contrôle | Résultat |
| --- | --- |
| URL dans `sitemap.xml` | 12 |
| URL canoniques indexables sur le site | 12 |
| Différence entre les deux ensembles | **aucune**, dans les deux sens |
| URL qui redirige dans le sitemap | aucune |
| Page `noindex` dans le sitemap | aucune (`/blog/` exclue) |
| `lastmod` | `2026-10-26`, valeur manuelle |

---

## 6. Liens internes

| Contrôle | Résultat |
| --- | --- |
| Cibles `href="/…"` résolues sur les 15 pages | **0 lien cassé** |
| Liens sortants | GitHub uniquement, avec `rel="noopener noreferrer"` |

---

## 7. Images et textes alternatifs

| Contrôle | Résultat |
| --- | --- |
| Images porteuses de sens sans `alt` | 0 |
| `alt=""` | 1, volontaire : le portrait de l'ouverture, dans un conteneur `aria-hidden`, doublon décoratif du portrait réel |
| Dimensions déclarées | oui sur toutes les images affichées |
| `srcSet` du portrait du hero | 720 px et 1254 px, `sizes` adaptés |

---

## 8. Titres et structure

| Contrôle | Résultat |
| --- | --- |
| `h1` par page | exactement 1 sur les 15 pages |
| Titres dupliqués dans une même page | **0** |
| Sauts de niveau (`h1` vers `h3`) | aucun |
| Paragraphes dupliqués entre variantes desktop et mobile | 0 (les blocs mobiles ne se répètent plus) |

---

## 9. Rendu sans JavaScript

| Contrôle | Résultat |
| --- | --- |
| Texte principal présent dans le HTML servi | oui : identité, réponse directe, FAQ, projets, titres, liens |
| FAQ lisible sans interaction | oui, aucun accordéon |
| Bloc de réponse lisible sans interaction | oui |
| Navigation utilisable | liens réels dans le HTML |

---

## 10. Contrastes mesurés (thème clair)

| Élément | Ratio | Minimum requis |
| --- | --- | --- |
| Corps du bloc de réponse | 11,04:1 | 4,5:1 |
| Questions de la FAQ | 18,65:1 | 4,5:1 |
| Réponses de la FAQ | 11,04:1 | 4,5:1 |
| Intitulés en petites capitales du bloc de réponse | 4,42:1 | 4,5:1 pour du texte courant, 3:1 pour du texte large |
| Libellés des liens contextuels | 18,65:1 | 4,5:1 |
| Textes des liens contextuels | 11,04:1 | 4,5:1 |

Point d'attention honnête : les intitulés en 8,6 px du bloc de réponse sont à 4,42:1, soit juste sous le seuil de 4,5:1 pour du texte courant. Ils sont en capitales espacées et de rôle décoratif (le contenu utile est dans la valeur, à 18,65:1). Si le propriétaire veut la conformité stricte, il suffit d'assombrir légèrement `--ink-mute` : une ligne de CSS, non appliquée ici pour ne pas toucher aux jetons de couleur du design system sans accord.

---

## 11. Performance mesurée (laboratoire, export local)

| Profil | FCP | LCP | Élément LCP | CLS |
| --- | --- | --- | --- | --- |
| Mobile 390 px, réseau bridé 1,6 Mbit/s + 150 ms, CPU 4× | 3,3 s | 3,3 s | `portrait-hero-720.jpg` (35 Ko transférés) | 0,018 |
| Desktop 1440 px | 0,24 à 0,30 s | 0,24 à 0,30 s | `portrait-hero-720.jpg` | 0,003 |

Le LCP mobile est dans la zone « à améliorer » sur ce profil volontairement sévère. Détail et pistes dans `11-technique-performance.md`. **Aucun chiffre terrain n'est disponible** : la Search Console n'est pas configurée.

---

## 12. Design inchangé

| Contrôle | Résultat |
| --- | --- |
| Captures avant / après de l'accueil (1440 px et 390 px) | identiques, hors le titre principal désormais lu correctement |
| Logo officiel | intact, jamais remplacé |
| Portrait réel | intact |
| Thème clair par défaut | oui |
| Thème sombre | vérifié sur les nouveaux blocs |
| Animations GSAP, scène Three.js, tambour de projets | conservées |
| Rail vertical desktop, navigation, architecture des pages | inchangés |
| Tirets dans le contenu visible | aucun ajouté |
| Nouveaux blocs | trois, tous sur la page À propos, dans le style existant |

---

## 13. Absence de revendication fausse

| Contrôle | Résultat |
| --- | --- |
| Témoignages inventés | 0 |
| Chiffres clients, taux, pourcentages de compétence | 0 |
| Certifications, diplômes, mentions | 0 |
| Années d'expérience | aucune |
| Epitech présenté comme établissement | non : « expérience immersive, pas une inscription universitaire » |
| Résultat MIABE présenté comme individuel | non : « 8e place en équipe » |
| Classement Cursor inventé | non : « aucun classement individuel n'a été communiqué » |
| Profils inventés dans `sameAs` | 0 |

---

## 14. Contenu personnel ou religieux

| Contrôle | Résultat |
| --- | --- |
| Recherche dans le code source | aucune occurrence |
| Recherche dans l'export généré | aucune occurrence |
| Recherche dans les artefacts de migration | aucune occurrence |

Voir `03-nettoyage-reputation.md`.

---

## 15. Vérifications faites en production

| Contrôle | Résultat |
| --- | --- |
| `https://kakpo-rosaire.vercel.app/llms.txt` | 200, contenu conforme |
| `https://kakpo-rosaire.vercel.app/robots.txt` | 15 groupes de robots nommés, `OAI-SearchBot` présent |
| `https://kakpo-rosaire.vercel.app/sitemap.xml` | 12 URL, `lastmod` `2026-10-26` |
| `https://kakpo-rosaire.vercel.app/a-propos/` | réponse directe, FAQ et pied de page rendus, titre attendu |
| `https://kakpo-rosaire.vercel.app/competences/` | liens contextuels rendus |
| Balise `google-site-verification` | une seule occurrence par page dans l'export (accueil, À propos, Journal, 404, étude de cas), positionnée dans le `<head>` |

La présence de la balise sur la production n'a pas pu être relue directement : les requêtes sortantes de cet environnement vers la production échouent, et l'outil de récupération de pages ne restitue pas le contenu du `<head>`. Ce qui est vérifié ici est l'export généré par le build déployé, commit `dbb38a9`. Dans la Search Console, la vérification elle-même tranchera.

Fait après la fusion du lot : le déploiement Vercel porte les changements.

Non vérifiable depuis cet environnement :

- le code HTTP d'une redirection `/Portfolio/` (les requêtes `curl` sortantes vers la production échouent ici ; seul le contenu des pages a pu être lu par l'outil de récupération de pages) ;
- l'état réel de `github.io` après désactivation, puisque la désactivation n'est pas faite ;
- les comptes Search Console et Bing, qui n'existent pas encore côté propriétaire.

Ces trois points sont signalés comme non vérifiés, pas comme réussis.
