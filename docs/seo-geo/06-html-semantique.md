# HTML sémantique, titres et contenu lisible

Contrôles effectués sur l'export statique réel (`krafter/out`), pas sur le DOM d'un navigateur avec JavaScript : c'est ce que reçoit un robot.

---

## 1. Un `h1` par page, vérifié

| Page | `h1` | Nombre |
| --- | --- | --- |
| `/` | ROSAIRE KAKPO. | 1 |
| `/a-propos/` | Un artisan du numérique | 1 |
| `/projets/` | Travaux. | 1 |
| `/projets/skillbridge/` | SkillBridge | 1 |
| `/services/` | Concevoir et construire | 1 |
| `/competences/` | La stack, sans pourcentage | 1 |
| `/contact/` | Parlons du projet | 1 |
| `/blog/` | Notes de terrain | 1 |
| 404 | Page introuvable | 1 |

Contrôle automatique : `grep -c "<h1" out/**/index.html` doit renvoyer 1 partout.

---

## 2. Hiérarchie des titres

Règle appliquée : `h1` pour le titre de page, `h2` pour les sections, `h3` pour les éléments d'une section. Jamais de saut de niveau.

Plan de `/a-propos/`, qui est la page la plus dense :

```
h1  Un artisan du numérique
h2  Qui est Rosaire Kakpo ?          (bloc de réponse directe)
h2  L'histoire de THE KRAFTER
h2  Deux parcours, en parallèle
  h3  Institut Universitaire Les Cours Sonou
  h3  FLLAC
h2  Là où j'apprends en équipe
  h3  The InnerBuild
  h3  Excellence Team
  h3  Lynus Labo
h2  Sur le terrain
  h3  MIABE Hackathon
  h3  Arduino Days 2026
  h3  Cursor Hackathon 2026
  h3  Piscine immersive Epitech 2026
h2  Trois convictions
  h3  La structure avant le style
  h3  Le mouvement doit expliquer
  h3  Le code fait partie du design
h2  Comment j'en suis arrivé là
  h3  Cotonou / Le code, puis le design / Produits, hackathons, clients / THE KRAFTER
h2  Design et développement, même geste
h2  Les réponses courtes
  h3  Que fait Rosaire Kakpo ? (et quatre autres)
h2  TRAVAILLONS ENSEMBLE.            (bandeau de contact, présent partout)
```

---

## 3. Problèmes corrigés

| Problème | Correction | Effet |
| --- | --- | --- |
| H1 lu « ROSAIREKAKPO. » (grille CSS supprimant l'espace entre les lignes) | `display: block` + espace réelle entre les deux masques | Le nom exact est lu et indexé, rendu identique |
| « Design × Code » présent deux fois en `h2` (version collante desktop et version mobile) | Le `h2` du bloc collant reste seul ; la version mobile ne le répète plus | Un seul titre, un seul plan |
| « KRAFTER / Guidance » en `h2` sur toutes les pages, dans un panneau fermé et `inert` | Devenu un `span` nommant la boîte de dialogue par `aria-labelledby` | Plus de titre fantôme |
| Question « Qui est Rosaire Kakpo ? » deux fois sur About | Posée une seule fois, en `h2` | Plus de doublon |
| Année affichée deux fois (« Arduino Days 2026 » + badge « 2026 ») | Badge affiché seulement si le nom ne porte pas déjà l'année | Lecture propre |
| Le bandeau de contact était lu « TRAVAILLONSENSEMBLE. » | Espace réelle entre les deux lignes | Lu correctement |
| Les étapes « Design × Code » n'étaient pas des titres sur mobile | `h3` sur mobile, boutons conservés sur desktop | Structure sans casser l'interaction |

---

## 4. Éléments structurants

| Élément | Usage |
| --- | --- |
| `main#main` avec `tabindex="-1"` | Cible du lien d'évitement, focusable par script |
| `header.page-head` | En-tête de chaque page interne |
| `section` avec `aria-labelledby` | Chaque section pointe vers son propre titre : aucune section anonyme |
| `article` | Chaque question de la FAQ, chaque carte de projet |
| `nav` | Navigation principale, rail vertical, pied de page, fil d'Ariane |
| `footer` | Pied de page |
| `dl` sur le bloc de réponse | Les quatre faits (nom, identité, métier, ville) sont une liste de définitions, pas des `div` |
| `time` | Années des projets et des expériences, quand une année est affichée |
| `figure` / `figcaption` | Portraits et captures |

---

## 5. Contenu jamais uniquement dans l'animation

Règle : tout ce qui a du sens existe dans le HTML servi, avant toute animation.

| Point | Vérification |
| --- | --- |
| Le texte du hero, le nom, le rôle, l'accroche | Présents dans `out/index.html` |
| Les titres animés mot par mot (`SplitHeading`) | Le texte complet est dans le HTML ; le découpage n'a lieu qu'après le rendu, côté client, et est annulé au démontage |
| Les révélations au scroll | `gsap.from()` : l'état final est le HTML. Si le JS ne s'exécute pas, tout reste visible |
| Le tambour de projets (3D) | Les douze cartes et leurs liens sont dans le DOM, accessibles au clavier |
| La scène Three.js | Décorative, `aria-hidden`, doublée par le portrait image |
| Le portrait découpé de l'ouverture | L'image réelle est présente, le canvas est décoratif |
| La FAQ | Texte visible, sans accordéon, sans bouton |
| Le bloc de réponse | Texte visible, sans interaction |

Contrôle : l'export a été chargé avec JavaScript désactivé, le texte principal et les liens restent lisibles.

---

## 6. Liens internes

| Type | État |
| --- | --- |
| Liens de navigation | Tous les libellés décrivent leur destination (« Découvrir mes projets », « Le parcours et les communautés ») |
| Liens contextuels ajoutés | Trois liens en bas des compétences, rédigés en phrases, vers projets, services et parcours |
| « Cliquez ici », « en savoir plus » | Aucune occurrence |
| Liens cassés dans l'export | 0 (contrôle sur les 15 fichiers HTML, toutes les cibles `href="/…"` résolues) |
| Liens sortants | GitHub uniquement, avec `rel="noopener noreferrer"` |
| Fil d'Ariane | `BreadcrumbList` sur chaque page interne, avec les URL dans la forme servie |

---

## 7. Images et textes alternatifs

| Image | `alt` | Remarque |
| --- | --- | --- |
| Portrait du hero | « Portrait de Rosaire Kakpo en costume blanc et chemise noire, devant un grand disque orange. » | Descriptif, pas de mots clés |
| Portrait éditorial (À propos) | Même description, adaptée au cadrage | Une seule source de vérité pour l'`alt` |
| Captures de projets | Décrivent l'écran réellement montré | Renseignées dans `data/projects.ts`, version FR et EN |
| Logo THE KRAFTER | « THE KRAFTER, logo officiel » | Image de marque, texte alternatif court |
| Portrait de l'ouverture | `alt=""` | Volontaire : l'image est dans un conteneur `aria-hidden`, doublon décoratif du portrait réel |
| Canvas, scènes, tracés SVG | `aria-hidden="true"` | Décor pur |

Noms de fichiers : `portrait-hero.jpg`, `portrait-editorial.jpg`, `portrait-hero-720.jpg`, `campusly.webp`, `apple-confidence.webp`, `tontine-chain.webp`, `synnova.webp`. Descriptifs et sans bourrage.

---

## 8. Accessibilité clavier et contraste

| Contrôle | Résultat |
| --- | --- |
| Éléments focalisables visibles sur `/a-propos/` | 25, tous dans l'ordre de lecture |
| Focus visible | Conservé sur les liens ajoutés (`:focus-visible`) |
| Contrastes des nouveaux blocs (mesurés, thème clair) | Corps de texte 11,04:1 ; questions 18,65:1 ; réponses 11,04:1 ; intitulés en petites capitales 4,42:1 (au-dessus du minimum de 3:1 pour du texte non courant, à surveiller si la taille augmente) |
| Contrastes en thème sombre | Vérifiés visuellement sur captures : corps de texte et questions lisibles |
| Mouvement réduit | Les révélations et parallaxes sont désactivés, le contenu reste entier |
| Zoom 200 % | Mise en page en une colonne à partir de 1023 px, aucune coupure |
