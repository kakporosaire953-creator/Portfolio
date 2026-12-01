# Nettoyage du contenu et réputation numérique

Périmètre strict : **uniquement les supports contrôlés par le propriétaire**. Aucun site tiers, aucun réseau social, aucun résultat de recherche n'a été modifié, et aucun ne peut l'être depuis ce dépôt.

---

## 1. Méthode

1. Recherche textuelle dans tout le code source du site (textes français et anglais, métadonnées, titres, descriptions, données de projets, données de parcours, `alt`, noms de fichiers) sur les thèmes à retirer : prénoms et noms sans rapport, vocabulaire religieux, activités d'église ou de dévotion, éléments personnels ou communautaires non professionnels.
2. Même recherche sur l'export statique généré, c'est-à-dire le HTML réellement servi, y compris les blocs `aria-hidden`, les balises `meta` et les scripts de données.
3. Même recherche sur les anciens artefacts encore présents dans le dépôt (page de renvoi à la racine, dossier `legacy-pages`).
4. Pour chaque correspondance, distinction entre un **homonyme métier légitime** et un contenu réellement hors sujet.

Commandes utilisées (résumé) :

```bash
# contenu du site
grep -rniE "marie|église|eglise|church|prière|priere|foi|religieu|dévotion|devotion|catholique|chorale" \
  krafter/app krafter/components krafter/data krafter/lib krafter/public

# export généré
grep -rniE "marie|église|church|prière|foi|chorale" krafter/out --include=*.html

# artefacts de migration
grep -rniE "marie|église|church|prière|foi" index.html legacy-pages README.md
```

---

## 2. Résultat

**Aucun contenu personnel, religieux ou communautaire sans rapport avec l'activité professionnelle n'a été trouvé dans les supports contrôlés par le propriétaire.**

Les seules occurrences approchantes sont des mots métier, conservés volontairement :

| Occurrence | Contexte | Décision |
| --- | --- | --- |
| « transmissions » / « transmission » | Vocabulaire du design et de la communication | Conservé : rien à voir avec un contenu religieux. |
| « missions » | Désigne les missions professionnelles (freelance) dans le vocabulaire du site | Conservé : sens commercial, pas communautaire. |
| « communauté » | Désigne The InnerBuild, Excellence Team et Lynus Labo, cités comme engagements tech | Conservé : ce sont des faits professionnels demandés dans la fiche d'identité. |
| « Marie » | Aucune occurrence | — |

Autrement dit : **le nettoyage n'a rien eu à retirer**. Le travail utile n'était pas là. Il était dans ce qui manquait (une identité explicite) et dans ce qui était mal structuré (titres, balisage). Prétendre avoir supprimé un contenu qui n'existait pas aurait été un faux rapport.

---

## 3. Inventaire des URL à surveiller

| URL | Support | Propriétaire | Contenu sensible constaté | Action |
| --- | --- | --- | --- | --- |
| `https://kakpo-rosaire.vercel.app/**` | Site actuel | Oui | Aucun | Rien à retirer. Contenu professionnel vérifié. |
| `https://kakporosaire953-creator.github.io/Portfolio/**` | Ancien site, 18 URL | Oui | Aucun contenu personnel constaté, mais contenu **obsolète** et concurrent du site actuel | `noindex` posé, puis extinction de la source. Voir `legacy-pages/README.md`. |
| `https://github.com/kakporosaire953-creator/Portfolio` | Dépôt | Oui | Champ « Website » pointant vers l'ancienne adresse GitHub Pages | Action propriétaire : mettre l'URL Vercel. |
| Profil GitHub, profil LinkedIn | Réseaux | Oui | Non vérifiés dans cet audit (pas d'accès) | À aligner sur la fiche d'identité (`02-identite-numerique.md`). |
| Tout autre site, annuaire, article, post de communauté | Tiers | **Non** | Non audité | Ne pas toucher. Voir ci-dessous. |

---

## 4. Contenus tiers : ce qu'on peut et ne peut pas faire

Un contenu publié par un tiers (école, communauté, journal, plateforme) appartient à son éditeur. Le retrait ou la correction passe par une demande adressée à cet éditeur, jamais par une modification technique.

Ce qui a été fait ici : rien sur ces supports, et aucune affirmation sur leur contenu, faute d'accès. Ce qui reste à faire, si un contenu hors sujet existe ailleurs :

1. Identifier l'éditeur réel (association, établissement, compte).
2. Le contacter en décrivant précisément la page et la correction demandée.
3. Si le contenu est diffamatoire ou manifestement illicite, passer par les procédures officielles de la plateforme puis, en dernier recours, par le formulaire de retrait de contenu de Google, qui exige une décision de justice ou une base légale.
4. Ne jamais tenter de noyer un résultat par du contenu de remplissage : c'est contraire aux règles des moteurs et inefficace sur le long terme.

Un résultat de recherche n'est pas un contenu : il se corrige en corrigeant la source, ou il disparaît quand la source disparaît. C'est exactement le cas de l'ancien site GitHub Pages.

---

## 5. Contrôle continu

À refaire après chaque ajout de texte :

```bash
cd krafter
grep -rniE "marie|église|church|prière|foi|chorale" app components data lib public
grep -rniE "marie|église|church|prière|chorale" out --include=*.html
```

Une seule ligne de résultat suffit à déclencher une relecture : soit c'est un homonyme métier, soit c'est un contenu à retirer. La règle appliquée dans ce dépôt : conserver le contenu professionnel authentique, ne jamais inventer de remplacement.
