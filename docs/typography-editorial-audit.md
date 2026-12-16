# Audit préalable — typographie et architecture éditoriale

## 1. Dépôt, avant modification du code

Application existante : `krafter/`, Next.js App Router 15 / React 19, TypeScript, Tailwind 4 importé pour son socle ; la direction artistique est en CSS écrit à la main. Production : export statique `krafter/out` via `scripts/build-export.mjs`, configuration Vercel à la racine. Les endpoints `app/api` sont exclus de cet export : aucune promesse d'envoi serveur ne doit être faite sans hébergement/fournisseur configuré.

Routes actuelles : `/`, `/a-propos/`, `/projets/`, six `/projets/[slug]/`, `/services/`, `/competences/`, `/blog/`, `/contact/`, `/galerie/`, erreur 404. Le journal est vide, volontairement noindex. Aucun article publié et aucune route d'article actuelle. Aucun détail de service actuel.

Dépendances : `RootLayout` charge les polices, les neuf feuilles globales, Providers (thème/langue), navigation, footer, intro, assistant, révélations et décor. `PageHead` est commun aux sept index intérieurs ; `SectionHead`, `ContactBand`, composants d'animation sont partagés avec l'accueil. `ServicesIndex` de l'accueil consomme les mêmes données de services que l'index intérieur : ne pas modifier son contenu ni sa structure. `Story` n'est utilisé qu'à la fin de À propos.

Typographie initiale : Manrope Variable pour le texte courant et les titres ; IBM Plex Mono pour métadonnées et annotations, imports Fontsource dans le layout. Pas de fonte propriétaire locale à conserver. Familles définies dans `globals.css`, mais tailles/interlignes/graisses dispersés dans `pages.css`, `chrome.css`, `competencies.css`, `motion.css`, etc. Échelle `--step-*`, primitives `.title-*`, `.meta`, `.lede`, `.btn` déjà présentes. La migration doit remplacer les familles et relier les anciens sélecteurs à des rôles centraux, pas introduire une deuxième identité pour les pages internes.

Thèmes : attribut `data-theme`, variables sémantiques, thème initial clair et préférence stockée. Langue : FR par défaut, EN à la même URL via LocaleProvider. Conserver ce fonctionnement et ne pas inventer de hreflang. Navigation : header liquide, rail desktop, dialogue mobile ; footer commun, assistant flottant. Conserver ces composants et leurs comportements.

Mouvement : GSAP/ScrollTrigger/Flip, splitWords maison, TypographyMorph, CinematicReveal, ImageDistortion, DepthParallax, séquence canvas, Three.js à chargement dynamique. Les timelines dépendent de la taille des textes et les masques possèdent déjà une marge de sécurité. Pas de scroll hijacking à ajouter. Préserver les timelines et les composants de l'accueil ; les contrôles doivent attendre les fontes et rafraîchir ScrollTrigger.

## 2. Référence Elton : ce qui est observé et ce qui ne l'est pas

Pages consultées via récupération web : accueil, blog, projets, étude Ever After Events, services, compétences, À propos, contact. Principes observables dans le document : label court → titre affirmé → introduction ; métadonnées séparées du texte ; projets numérotés, année, contexte, technologies et actions ; services détaillés avec public/livrables ; compétences regroupées avec usage concret ; parcours chronologique ; journal avec catégorie/date/durée/résumé ; étude de cas articulée problème → approche → résultat, puis processus et captures. Ne pas réutiliser ses textes, actifs, mesures ni réalisations.

**Limite technique importante :** le domaine de référence n'est pas accessible directement par le réseau du navigateur/sandbox (`curl` échoue en TLS). L'outil de lecture web donne le contenu mais pas le CSS, les styles calculés ni les ressources de fonte. Il n'est donc pas possible de certifier les polices ou les mesures desktop/mobile du site actuellement déployé.

Source publique complémentaire inspectée : `thekiller-dev/elton_portfolio_pro`, `src/index.css` et `tailwind.config.ts` (GitHub). Elle déclare **Inter (300–800)** et **JetBrains Mono (400–600)**. Ce dépôt ancien possède une palette différente ; son identité avec le site actuel n'est pas établie. Ces noms sont donc identifiés dans **cette source historique seulement**, pas présentés comme les fontes calculées du site actuel. Aucun code ou actif de ce dépôt sans licence n'est copié.

## 3. Décision de migration

Famille principale retenue : **DM Sans Variable**, alternative libre OFL à la grotesque éditoriale documentée dans la source historique : formes ouvertes pour les paragraphes, large plage de graisses, titres denses sans serif ni effet de style artificiel. Famille secondaire : **JetBrains Mono**, limitée aux indices, dates, métadonnées et code. Auto-hébergement via Fontsource, sous-ensemble latin contenant les accents français et œ. Aucun appel Google Fonts. Ce choix est explicite et n'est pas une identification inventée de la fonte live d'Elton.

Un seul fichier `typography.css` centralise les rôles display/h1/h2/h3/carte/corps/soutien/label/navigation/bouton/formulaire/article/code/footer. Les variables historiques seront des alias vers les nouveaux rôles. Les styles de composition ne doivent plus posséder leurs propres familles. Conserver les proportions spécifiques du nom du hero via les variables centralisées et les limites de conteneur existantes.

Accueil gelé : `app/page.tsx`, sections, ordre, contenu, visuels, interactions et timelines conservés. Changements autorisés : chargement des fontes, règles typographiques centrales et corrections de largeur liées aux nouvelles métriques.

Intérieurs : réutiliser PageHead et les sections existantes, créer les détails des quatre services à partir de leurs données réelles, une infrastructure d'articles typée sans article fictif ni URL vide indexable. Enrichir navigation interne, filtres/recherche, sommaires, repères et précédent/suivant ; conserver toute information existante.

Contact : préserver la validation et les mécanismes d'API existants. Pour l'export statique, afficher sans ambiguïté l'ouverture de l'application e-mail et la copie du brief ; ne jamais afficher « envoyé » pour un simple mailto. Un véritable envoi serveur reste tributaire d'une configuration de fournisseur et d'hébergement.

## 4. Réalisation

- `app/fonts.ts`, `app/layout.tsx`, `styles/typography.css` : deux fichiers variables locaux (DM Sans ~37 Ko, JetBrains Mono ~40 Ko), rôles et échelle fluide uniques, alias historiques conservés ; retrait des anciennes familles et dépendances. Licences OFL jointes dans `docs/font-licenses/`.
- `styles/editorial.css`, `InteriorPageLayout`, `EditorialNavigation` : compositions intérieures ouvertes, navigation de sections et FAQ natives ; panneaux glass réservés au contexte existant.
- Projets : recherche insensible aux accents, filtres et compteur dérivés des vrais projets. Six études : sommaires, informations techniques, captures existantes, précédent/suivant et contact, sans mesure inventée.
- Services : quatre routes réelles (`frontend-development`, `ui-ux-design`, `digital-products`, `e-commerce`), périmètre, public, processus, livrables, FAQ et projets liés.
- Compétences : cinq familles conservées, usages et compteurs ; aucune jauge. À propos : portrait existant, informations de formation et communautés conservées, histoire THE KRAFTER à la fin.
- Journal : données publiées toujours vides. Schéma et template d'article avec métadonnées, H2/H3, illustration, code, sommaire sticky desktop et ancres mobiles ; état vide honnête, aucune fausse publication. L'export Next ne sait pas exporter un segment dynamique vide : le wrapper de build met temporairement le template hors de `app`, puis le restaure dans un `finally`.
- Contact : validation et focus premier champ invalide ; préremplissage service ; en statique, préparation e-mail et copie, jamais succès d'envoi simulé. L'API réelle non statique est conservée.
- Galerie : filtres et viewer conservés, portrait et mise en avant d'une image sur desktop. Aucun remplacement d'actif par un visuel générique.
- GSAP et SplitHeading attendent `document.fonts.ready` avant mesure ; contenu lisible sans animation. Structure, textes, ordre et JSX de l'accueil inchangés (hors commentaire de fonte dans Competencies). Ajustements textuels de contraste uniquement, pas de recomposition.

## 5. Contrôles exécutés

- Export de production statique, TypeScript, audits SEO, texte et markup : PASS. SEO : 20 HTML, 17 URL uniques de sitemap ; les alias historiques restent disponibles. Markup : 38 documents incluant les alias.
- Matrice navigateur : **432 combinaisons** = 18 routes × 6 largeurs (320/390/768/1024/1280/1440) × FR/EN × clair/sombre, reduced motion. Mesure des Range texte et non seulement du body. Images neutralisées dans ce scan ; photos réelles présentes dans les captures séparées. Après les correctifs de couleurs, nouveau passage 320 px : **36 PASS**.
- Captures à 390/1440 pour accueil, projets, services, journal, À propos, étude Campusly, contact, compétences, galerie et détail service ; revue visuelle des captures principales, plus contrôle sombre des compétences.
- Template article : fixture locale temporaire non publiée, testée à 320/768/1440 ; hiérarchie H1/H2/H3, code focusable, liens TOC, sticky desktop/non-sticky mobile et absence de débordement : PASS. Fixture supprimée ; `articles.json` reste `[]`.
- `scripts/qa-editorial.mjs` : recherche, zéro résultat, filtre catégorie, menu mobile/Escape, assistant et chaîne de 160 caractères à 320/390/768, FAQ au clavier, ancres, galerie/ArrowRight/Escape, validation contact, focus, service prérempli, état « brief prêt » sans POST, thème persistant et raccourci langue : PASS.
- Même script : 18 routes à 390 px avec mouvement normal, titres visibles après délai de sécurité et aucune erreur JS : PASS. WebGL désactivé dans Chromium de test ; la qualité GPU Three.js doit encore être revue sur appareil réel.
- Axe-core WCAG 2 A/AA + 2.1 AA : **36 pages/thèmes à 390 px, aucune violation détectée** après corrections des contrastes texte/boutons. Ce contrôle automatisé FR ne vaut pas certification d'accessibilité, ni test lecteur d'écran humain.
- Couleurs : surfaces orange de marque conservées ; texte orange clair adapté via `--orange-ink: #ad3c00`, texte sombre sur boutons orange ; sombre avec accent plus clair. Correctifs de numéros, libellés et titres galerie sombre.
- Polices chargées réellement dans Chromium : deux faces `bodyFont`/`annotationFont`, variables attendues et aucun appel à Google Fonts. Fichiers statiques ~77 Ko au total avant compression HTTP.

## 6. Réserves avant validation définitive

1. **Fontes live de référence non certifiées.** Il manque un relevé CSS/réseau du site actuel ; DM Sans est une alternative documentée, non une identification. Une capture DevTools ou les fichiers CSS de référence permettrait de lever cette réserve.
2. **Stabilité sous fonte artificiellement retardée de 500 ms :** CLS mesuré 0 sur accueil/journal, ~0,0022 projets, ~0,0018 détail UI/UX, mais **~0,198 sur Contact mobile** (recomposition de l'en-tête et du paragraphe). Les fontes sont préchargées et les animations attendent leur disponibilité ; ne pas prétendre avoir supprimé tout décalage. Optimisation des métriques de fallback / réservation de lignes à poursuivre avant une validation performance stricte. Ce sont des mesures labo locales, pas des Core Web Vitals terrain.
3. Le formulaire statique nécessite un client e-mail ou la copie du brief. Aucun test d'envoi fournisseur réel effectué ; il exigerait hébergement serveur et configuration fournisseur. Aucun message réel envoyé pendant les tests.
4. Pas de certification Safari/iOS matériel, lecteur d'écran humain ou benchmark Lighthouse réseau mobile. Le scan complet de texte est en mouvement réduit ; le mouvement normal a été contrôlé séparément à 390 px.
5. Aucune fusion ni aucun déploiement autorisé/exécuté. Cette livraison est une proposition à relire, les réserves ci-dessus ne doivent pas être masquées.

### Reproduire les contrôles

Dans `krafter` : `npm ci`, `npm run build:export`, `npm run typecheck`, `npm run qa:seo`, `python3 scripts/qa-text.py`, `python3 scripts/qa-markup.py`. Servir `out` sur le port 4173. Pour les tests navigateur optionnels, installer `puppeteer-core` dans un dossier de tooling hors dépôt, puis définir `NODE_PATH`, `QA_CHROMIUM`, éventuellement `LD_LIBRARY_PATH`, et lancer `node scripts/qa-responsive.mjs` / `node scripts/qa-editorial.mjs`. `THEME=dark` pour la seconde matrice ; `WIDTHS` et `LANGS` pour cibler un sous-ensemble.

