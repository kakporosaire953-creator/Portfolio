# Correctifs responsive et interactions — 26 octobre 2026

Audit local du véritable export `krafter/out` dans Chromium, et non du domaine déployé. Aucun déploiement ni fusion automatique. Le périmètre testé ne permet pas de promettre l'absence de tout bug sur tout navigateur.

## Bugs reproduits et corrections

- **Navigation à 320–360 px** : une règle `max-width: 360px` masquait le bouton du menu (`display: none`). Elle est remplacée par des espacements compacts. Bouton mesuré à 320 px après correction : 42 × 44 px, à l'intérieur de l'écran. Ouverture et fermeture vérifiées.
- **Assistant, messages sans espaces** : une chaîne de 160 caractères étendait la conversation à plus de 1 300 px à 390 et 768 px. `min-width: 0` et `overflow-wrap: anywhere` contiennent le texte dans sa bulle, sans cacher le contenu.
- **Courriel dans le footer** : suppression du tronquage par ellipse ; l'adresse complète peut passer à la ligne dans sa colonne.
- **Fenêtres de titres** : les rectangles de texte Manrope dépassaient verticalement des masques serrés du hero, du portail, des noms de projets et de la section contact. Ajout de marges de sécurité de 0,25 em dans les masques, compensées par des marges négatives pour garder le rythme. La mesure couvre les rectangles de texte complets, plus conservateurs que les seuls pixels des glyphes. Captures mobiles contrôlées visuellement.
- **Bandeau et réduction des animations** : l'animation était stoppée, mais une partie du premier groupe restait définitivement hors cadre. Le groupe unique passe désormais à la ligne ; le doublon décoratif est retiré de l'affichage dans ce mode.
- **Galerie horizontale de projets** : la disposition latérale restait active sur grand écran même sans ScrollTrigger (réduction des animations, fenêtre trop basse, pointeur tactile, budget désactivé ou JS indisponible). La liste verticale est maintenant le défaut ; seul un pin réellement initialisé active le mode horizontal via `data-hgal-active`. Les commandes de progression sont masquées lorsque ce mode est inactif.
- **Cycle de vie de la galerie** : les reconstructions différées tuaient le pin sans nettoyer les tweens des cartes. Nettoyage explicite, garde contre une reconstruction après démontage et réinitialisation du déplacement horizontal.

## Tests exécutés sur l'export final

- Mode animations réduites, thème clair : **168 combinaisons** (14 routes × 6 largeurs × FR/EN), réussite.
- Mode animations réduites, thème sombre : **84 combinaisons** (14 routes × 320/768/1440 × FR/EN), réussite.
- Largeurs du passage clair : **320, 390, 768, 1024, 1280, 1440 px**.
- Contrôle du texte dans tout le body : débordement horizontal du document, rectangles des lignes au-delà de la fenêtre ou coupés par un ancêtre, en excluant les éléments réellement masqués ou réservés aux lecteurs d'écran. Aucun débordement détecté dans ces passages.
- Interactions à 320/390/768 : menu, assistant, envoi local d'un message de 160 caractères sans espaces, fermeture avec Échap, déverrouillage du défilement : réussite. Les rectangles débordants des seuls `.sr-only` sont attendus et ne constituent pas du texte visible.
- Animations normales : accueil, projets, compétences, contact à 320/390/1440 ; quatre positions de défilement par page. Pas de débordement horizontal ni de verrouillage résiduel, aucune erreur JavaScript de page.
- Galerie à 1440 : pin présent et mode latéral actif. Redimensionnement à 768 : liste verticale, déplacement réinitialisé. Activation à chaud de la réduction des animations à 1440 : liste verticale, déplacement réinitialisé.
- TypeScript, export de production, QA SEO (16 fichiers / 13 URL), QA texte et QA structure (30 fichiers) : réussite.

Un premier balayage a été interrompu par une reconstruction de l'export et n'est pas comptabilisé dans les résultats. Le passage clair final a été relancé après la dernière reconstruction.

## Rejouer le contrôle des textes

`scripts/qa-responsive.mjs` est un outil optionnel hors build ; il nécessite Chromium et `puppeteer-core`. Aucun nouveau paquet ajouté aux dépendances du site.

```sh
# Depuis krafter/, contre un export déjà construit et servi :
QA_CHROMIUM=/chemin/vers/chromium QA_URL=http://localhost:4173 node scripts/qa-responsive.mjs
# Variantes : WIDTHS=320,768,1440 LANGS=fr,en THEME=dark
# NODE_PATH peut pointer vers des dépendances d'outillage installées hors dépôt.
```

Ce test géométrique utilise les dimensions et les polices réelles, mais bloque les téléchargements d'images/vidéos : il ne remplace pas une revue visuelle avec médias, un test des animations actives ou un essai sur Safari/iOS et sur le téléphone réel de Rosaire.
