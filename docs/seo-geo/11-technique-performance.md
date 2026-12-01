# Technique, performance et Core Web Vitals

Contrainte de départ : ne pas dégrader le frontend. Les animations GSAP, la scène Three.js et le tambour de projets restent. L'objectif est qu'ils ne retardent pas le contenu.

Mesures faites sur l'export statique réel (`krafter/out`, servi en local), Chromium sans cache, réseau bridé et processeur ralenti 4× pour le profil mobile. Ce sont des mesures de laboratoire, pas les données terrain de la Search Console.

---

## 1. Mesures

| Métrique | Mobile (390 px, réseau bridé, CPU 4×) | Desktop (1440 px) |
| --- | --- | --- |
| FCP | 3,3 s | 0,24 à 0,30 s |
| LCP | 3,3 s, élément = portrait du hero | 0,24 à 0,30 s |
| CLS | 0,018 | 0,003 |
| Nœuds DOM | environ 1 115 | environ 1 116 |
| Requêtes | 40 | 44 |

Interprétation honnête :

- Le LCP mobile est **dans la zone « à améliorer »** (2,5 s à 4 s) sur un profil volontairement sévère : réseau à 1,6 Mbit/s avec 150 ms de latence et processeur quatre fois plus lent qu'un téléphone récent. Sur un vrai téléphone en 4G, il est attendu plus bas.
- Le CLS est bon (< 0,1) dans les deux profils.
- L'INP n'a pas pu être mesuré de façon fiable sans interaction réelle : il n'est pas annoncé.

---

## 2. Ce qui a été corrigé

| Correction | Effet mesurable |
| --- | --- |
| Portrait du hero en `srcSet` (720 px et 1254 px) avec `sizes` | Le mobile télécharge 55 Ko au lieu de 99 Ko pour l'élément LCP. Le fichier 720 existait déjà, il n'était simplement pas branché. |
| `fetchPriority="high"` conservé sur le portrait | Le navigateur le télécharge avant les autres images. |
| Seule la première carte du tambour en `eager` | Trois requêtes d'images retirées du chemin critique. |
| Stubs du profil mobile retirés du HTML bloquant | Un `h2` et un paragraphe dupliqués en moins par page d'accueil. |
| Titre du panneau d'assistance en `span` | Un élément de moins dans le plan du document, sur toutes les pages. |

---

## 3. Ce qui a été volontairement laissé tel quel

| Élément | Poids | Pourquoi il reste |
| --- | --- | --- |
| GSAP + ScrollTrigger | inclus dans le bundle | Toute la grammaire de mouvement du site en dépend. Le retirer serait une refonte. |
| Three.js (scène orbitale du hero) | un chunk séparé | Décor signature, chargé en parallèle, jamais bloquant pour le texte. |
| Portrait éditorial préchargé | 72 Ko | Utilisé par l'ouverture et par la page À propos. Il est préchargé parce qu'il apparaît dans la première seconde. |
| Quatre captures de projets | 40 à 66 Ko chacune en WebP | Elles ne sont plus toutes en eager. En WebP, elles sont déjà à moitié du poids du JPEG équivalent. |
| Animations d'entrée | sans coût réseau | Elles ne bloquent ni le premier rendu ni le scroll, et sont désactivées sous `prefers-reduced-motion`. |

Aucune animation n'a été supprimée et aucune page n'a été simplifiée visuellement.

---

## 4. Pistes restantes, honnêtes

| Piste | Gain attendu | Risque |
| --- | --- | --- |
| Servir le portrait en AVIF avec repli JPEG | 20 à 30 % de poids en moins sur le LCP | Recompression d'une photo fournie : le rendu doit être vérifié visuellement avant adoption. |
| Précharger la police réellement utilisée dans le H1 | Quelques centaines de millisecondes sur le LCP texte | Dépend de la stratégie de chargement des polices, à valider sans décaler le rendu. |
| Décaler davantage le chargement du chunk Three.js | Libère de la bande passante sur mobile | Peut retarder la scène et donner une impression de vide. À arbitrer avec le propriétaire. |
| Réduire le DOM de l'accueil | Bénéfice incertain | Le DOM vient des sections riches, pas d'un défaut. |
| Preload conditionnel des captures | Marginal | Les images sont déjà en `lazy`. |

Ces pistes ne sont pas appliquées : elles touchent soit un fichier fourni, soit l'équilibre visuel. Elles sont listées pour que la décision soit prise en connaissance de cause, pas pour gonfler un rapport.

---

## 5. Images : état des lieux

| Fichier | Dimensions | Poids | Usage |
| --- | --- | --- | --- |
| `portrait-hero.jpg` | 1254 × 1254 | 99 Ko | Hero, desktop |
| `portrait-hero-720.jpg` | 720 × 720 | 55 Ko | Hero, mobile |
| `portrait-editorial.jpg` | 719 × 1273 | 72 Ko | Ouverture, page À propos |
| `portrait-navy.jpg`, `portrait-navy-640.jpg` | 719 × 1081, 640 × 962 | 79 Ko, 59 Ko | **Non utilisés** par le site actuel |
| `campusly.webp` | 1598 × 777 | 43 Ko | Capture de projet |
| `apple-confidence.webp` | 1588 × 778 | 50 Ko | Capture de projet |
| `tontine-chain.webp` | 1590 × 777 | 40 Ko | Capture de projet |
| `synnova.webp` | 1578 × 777 | 66 Ko | Capture de projet |
| `og.jpg` | 1200 × 630 | 64 Ko | Aperçu social |

Toutes les images affichées ont des dimensions déclarées en attributs `width` / `height` : c'est ce qui maintient le CLS à 0,018.

Deux fichiers `portrait-navy` ne sont plus référencés par le code. Ils ne pèsent rien pour un visiteur (ils ne sont pas servis) mais restent dans le dépôt : les supprimer demande de confirmer qu'ils ne servent à aucun autre usage. Question posée au propriétaire, pas de suppression unilatérale.

Les quatre copies JPEG des captures de projets ne sont pas référencées non plus : seul le WebP est utilisé. Même remarque.

---

## 6. Mobile et accessibilité clavier

| Point | État |
| --- | --- |
| Zone de clic | Tous les liens et boutons font au moins 44 px de haut sur mobile |
| Débordement horizontal | Aucun sur les pages testées à 390 px |
| Zoom 200 % | Mise en page en une colonne, aucun texte coupé |
| Focus clavier | Visible sur tous les éléments, y compris les liens ajoutés |
| Ordre de tabulation | Suit l'ordre de lecture |
| Mouvement réduit | Le contenu reste entier, rien ne dépend de l'animation |
| Police | Trois familles variables auto-hébergées (`@fontsource`), donc sans requête vers un tiers |
| Thème | Clair par défaut, sombre disponible, les deux vérifiés sur les nouveaux blocs |

---

## 7. Ce qu'il faut regarder dans la Search Console

Une fois le site vérifié, l'onglet **Core Web Vitals** donnera les chiffres terrain, seuls pertinents pour juger. Les valeurs de ce document sont des mesures de laboratoire et servent à comparer avant / après, pas à promettre un score.
