# Surveillance : Google Search Console et Bing Webmaster Tools

**Aucun de ces comptes n'a été créé, vérifié ou configuré dans le cadre de cette intervention.** Je n'ai pas d'accès aux comptes du propriétaire, et je ne peux pas en créer à sa place. Ce document est la procédure exacte, à exécuter par lui.

Tant que ce n'est pas fait, aucune donnée terrain (impressions, clics, position, indexation, Core Web Vitals) n'est disponible.

---

## 1. Google Search Console

### 1.0 Balise de vérification : déjà en place

La méthode **préfixe d'URL** est préparée dans le code. Le jeton
`akszElkvlXDFlrXOR-3T8rtxnmCTRCg8bRTDEHmXoWc` est déclaré une seule fois, dans
`krafter/lib/seo.ts` (`GOOGLE_SITE_VERIFICATION`), puis publié par le champ
`verification.google` des métadonnées du layout racine. Résultat : **une** balise

```html
<meta name="google-site-verification" content="akszElkvlXDFlrXOR-3T8rtxnmCTRCg8bRTDEHmXoWc"/>
```

dans le `<head>` de chaque page, page 404 comprise.

Deux conséquences pratiques :

- Dans la Search Console, choisir **Préfixe d'URL** et saisir
  `https://kakpo-rosaire.vercel.app/`. La méthode par balise meta ne vérifie pas
  une propriété de type **Domaine** : celle-ci exige un enregistrement DNS TXT.
- Ne pas retirer la balise après vérification. Si elle disparaît, Google perd la
  preuve et redemande la vérification.

### 1.1 Vérifier le domaine

**Méthode recommandée : propriété de domaine** (couvre `https://` et `http://`, avec et sans `www`, et tous les sous-domaines).

1. Aller sur <https://search.google.com/search-console>.
2. « Ajouter une propriété », choisir **Domaine**, saisir `kakpo-rosaire.vercel.app`.
3. Google affiche un enregistrement **TXT** à créer dans le DNS.
4. Comme le domaine appartient à Vercel : projet Vercel, **Settings**, **Domains**, puis la zone DNS gérée par Vercel, ajouter l'enregistrement TXT fourni.
5. Revenir dans la Search Console et cliquer sur « Vérifier ». La propagation DNS peut prendre de quelques minutes à quelques heures.

**Alternative immédiate : préfixe d'URL** (`https://kakpo-rosaire.vercel.app/`), vérifiée par la balise meta déjà en place. Plus rapide, mais ne couvre pas `http://` ni les sous-domaines.

### 1.2 Soumettre le sitemap

1. Menu **Indexation → Sitemaps**.
2. Saisir `sitemap.xml`.
3. Valider. Le statut doit passer à « Réussite » et 12 URL doivent être détectées.

Le sitemap est aussi déclaré dans `robots.txt`, ce qui suffit souvent, mais la soumission manuelle donne un état de lecture explicite.

### 1.3 Inspecter l'accueil et demander l'indexation

1. Barre de recherche en haut, saisir `https://kakpo-rosaire.vercel.app/`.
2. Cliquer sur **Tester l'URL en direct**.
3. Vérifier : « Page disponible », « L'exploration est autorisée », « Le rendu a réussi ».
4. Cliquer sur **Demander une indexation**. Quota limité à quelques demandes par jour.

À refaire pour `/a-propos/` en priorité : c'est la page qui porte la réponse directe.

### 1.4 Indexation des pages

Menu **Indexation → Pages**. Trois groupes à surveiller :

| Groupe | Attendu |
| --- | --- |
| Indexée | 8 pages au départ (accueil, À propos, Projets, Services, Compétences, Contact, 6 études de cas) |
| « Explorée, non indexée » | Normal au début pour les pages récentes. Si `/blog/` y apparaît avec « Exclue par la balise noindex », c'est le comportement voulu. |
| « Autre page avec balise canonique correcte » | Doit rester vide ou marginal : c'est le signe d'une canonique mal posée. |

### 1.5 Core Web Vitals

Menu **Expérience → Signaux Web essentiels**. Les données n'apparaissent qu'après un volume de visites réel. Les mesures de laboratoire de `11-technique-performance.md` servent de point de comparaison, pas de vérité terrain.

### 1.6 Requêtes de marque

Menu **Performance → Résultats de recherche**, filtre sur les requêtes contenant `rosaire kakpo` et `the krafter`. C'est l'indicateur le plus direct de l'objectif : être la destination de référence sur son propre nom.

À suivre aussi : `développeur frontend bénin`, `ui ux designer bénin`, `développeur react cotonou`. Ce sont des intentions concurrentielles, pas des acquis.

### 1.7 Anciennes URL

Menu **Indexation → Pages**, filtrer sur `github.io`. Si des URL de l'ancien site apparaissent encore, voir `13-checklist-suppressions-migration.md`.

---

## 2. Bing Webmaster Tools

Bing alimente aussi certains moteurs de réponse. La configuration est rapide et complémentaire.

### 2.1 Vérifier le site

1. Aller sur <https://www.bing.com/webmasters>.
2. **Ajouter un site**, saisir `https://kakpo-rosaire.vercel.app/`.
3. Trois options :
   - import depuis la Search Console (le plus simple, si le point 1 est terminé) ;
   - fichier XML de vérification déposé dans `krafter/public/` ;
   - balise meta dans `app/layout.tsx`.
4. Valider.

### 2.2 Soumettre le sitemap

Menu **Sitemaps**, ajouter `https://kakpo-rosaire.vercel.app/sitemap.xml`.

### 2.3 Inspecter une URL

Menu **Inspecter l'URL**, saisir chaque page principale, vérifier « Indexable » et l'absence d'erreur d'exploration.

### 2.4 IndexNow

IndexNow signale immédiatement une URL modifiée à Bing et à ses partenaires. Cela demande une clé et un appel HTTP à chaque publication : utile si le rythme de publication devient régulier, inutile pour un portfolio mis à jour quelques fois par an. Décision : **non mis en place**, documenté comme option.

### 2.5 Rapport sur les performances IA

Bing propose un rapport sur la manière dont le contenu est utilisé dans ses expériences génératives. À consulter une fois le site indexé, sans en attendre un levier : c'est un rapport de constat, pas un bouton de visibilité.

---

## 3. Ce qu'il faut regarder, et à quelle fréquence

| Échéance | À vérifier |
| --- | --- |
| Jour 1 | Propriété vérifiée, sitemap soumis, accueil et À propos inspectés et envoyés à l'indexation |
| Semaine 1 | Sitemap lu sans erreur, premières pages indexées |
| Semaine 4 | Toutes les pages indexables indexées, `/blog/` bien exclue, aucune anomalie de canonique |
| Mois 2 à 3 | Premières données de requêtes, y compris le nom de marque ; disparition progressive des URL `github.io` |
| Ensuite | Core Web Vitals terrain, nouvelles pages, contenu mis à jour |

---

## 4. Ce qui n'est pas promis

- Un classement en première position sur « développeur frontend Bénin ».
- Une apparition dans les aperçus IA de Google ou dans les réponses de ChatGPT.
- Un délai précis d'indexation.
- Un score Core Web Vitals donné.

Ce qui est promis : le site dit clairement qui il présente, le balisage décrit ce qui est visible, l'accès des robots est ouvert, le sitemap ne contient que des URL canoniques, et aucune revendication n'est inventée. Le reste appartient aux moteurs et au temps.
