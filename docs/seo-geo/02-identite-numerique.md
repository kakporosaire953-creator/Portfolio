# Identité numérique officielle : une seule histoire

Objectif : que le nom, le rôle, la ville, la formation et les réalisations soient écrits **exactement de la même façon** partout où ils apparaissent sur les supports contrôlés par le propriétaire.

---

## 1. Fiche d'identité de référence

Source unique dans le code : `krafter/lib/seo.ts`, constante `SITE_IDENTITY_FR`, reprise par le balisage `Person` et par le bloc de réponse de la page À propos. Si un fait change, il change à un seul endroit.

| Champ | Valeur publiée | Où |
| --- | --- | --- |
| Nom complet | Rosaire Kakpo | H1 du site, `Person.name`, page À propos, `llms.txt` |
| Identité créative | THE KRAFTER | Logo, `alternateName`, page À propos |
| Métier | Frontend Developer × UI/UX Designer | `jobTitle`, en-tête, page À propos |
| Activité complémentaire | Créateur de contenu tech | Page À propos, page Services |
| Ville | Cotonou, Bénin | `PostalAddress`, pied de page, accroche du hero |
| Formation 1 | Institut Universitaire Les Cours Sonou, deuxième année | Page À propos, `affiliation` |
| Formation 2 | FLLAC, deuxième année d'anglais | Page À propos, `affiliation` |
| Communautés | The InnerBuild, Excellence Team, Lynus Labo | Page À propos, `affiliation` |
| Résultats communautaires | The InnerBuild : 3e place saison 1, 2e place saison 2 | Page À propos, `llms.txt` |
| Hackathons et expériences | MIABE Hackathon (8e place, en équipe), Arduino Days 2026, Cursor Hackathon 2026, piscine immersive Epitech 2026 | Page À propos, `llms.txt` |
| Langues | Français, anglais | `knowsLanguage`, bascule FR/EN |
| E-mail | kakporosaire953@gmail.com | Page Contact, pied de page |

### Frontières explicites

Ces limites sont écrites sur le site lui-même, pas seulement ici. C'est ce qui protège la réputation : ce qui n'est pas vrai est dit faux, pas passé sous silence.

- Epitech est une **expérience immersive**, jamais une inscription universitaire. Formulation utilisée : « une expérience intensive, pas une inscription universitaire ».
- MIABE est un **résultat d'équipe**, affiché comme tel : « 8e place en équipe ».
- Les résultats The InnerBuild sont des résultats **de communauté**, distingués des hackathons.
- Aucun classement individuel n'est affiché pour le Cursor Hackathon : « aucun classement individuel n'a été communiqué, donc aucun n'est affiché ».
- Aucun pourcentage de compétence, aucune année d'expérience, aucun nombre de clients, aucune certification.
- Aucune date de diplôme, aucune mention.

---

## 2. Formulations exactes à réutiliser

Pour LinkedIn, GitHub, une bio, une candidature ou une signature d'e-mail, les phrases ci-dessous sont celles du site. Les réutiliser mot pour mot garantit la cohérence que les moteurs de recherche et les moteurs de réponse mesurent.

**Une phrase, français**
> Rosaire Kakpo, connu sous le nom THE KRAFTER, est un développeur frontend et designer UI/UX basé au Bénin.

**Une phrase, format court (bio, signature)**
> Rosaire Kakpo (THE KRAFTER), développeur frontend et designer UI/UX, Cotonou, Bénin.

**Rôle, format titre**
> Frontend Developer × UI/UX Designer

**Spécialités, format liste**
> React, Next.js, TypeScript, Tailwind CSS, GSAP, design systems, accessibilité, performance web.

**Anglais**
> Rosaire Kakpo, known as THE KRAFTER, is a frontend developer and UI/UX designer based in Benin.

Ce qu'il ne faut **pas** écrire, parce que le site ne le dit pas et que ce n'est pas vérifié : « expert », « +X années d'expérience », « fullstack », « certifié », « N clients satisfaits », « diplômé de », « ingénieur ».

---

## 3. `sameAs` : ce qui est déclaré, et pourquoi

| Profil | Déclaré dans `sameAs` | Raison |
| --- | --- | --- |
| `https://github.com/kakporosaire953-creator` | Oui | Profil confirmé, cohérent avec l'identité du dépôt. |
| LinkedIn | Non | URL de profil non fournie. Inventer une URL affaiblit l'entité au lieu de la renforcer. |
| Behance, Dribbble, X, Instagram | Non | Aucun profil confirmé. |

Pour ajouter un profil : le renseigner dans `data/profile.ts`, il remonte automatiquement dans `sameAs`, dans le pied de page et dans `llms.txt` si le lien y figure. Un profil mort ou approximatif coûte plus qu'il ne rapporte.

---

## 4. Cohérence entre les supports

| Support | Contrôlé par le propriétaire | Action |
| --- | --- | --- |
| Site Vercel | Oui | Fait dans cette intervention : identité, rôle, ville, formation, communautés, distinctions, limites. |
| README du dépôt | Oui | Décrit THE KRAFTER et Rosaire Kakpo de la même façon. |
| `llms.txt` | Oui | Reprend les mêmes faits, sans superlatif. |
| Profil GitHub | Oui | **À faire** : la bio et le champ « Website » doivent reprendre la phrase courte et pointer vers `https://kakpo-rosaire.vercel.app/`. Champ « Website » actuellement : l'ancienne URL GitHub Pages, donc une adresse morte. |
| Profil LinkedIn | Oui | **À faire** : titre = « Frontend Developer × UI/UX Designer », localisation Cotonou, formation Les Cours Sonou et FLLAC en cours. Ne pas y écrire Epitech comme établissement. |
| Ancien site GitHub Pages | Oui | Page `noindex` de renvoi, puis extinction. |
| Annuaire, site d'école, article de presse, post de communauté | **Non** | Ne pas modifier : un tiers est l'éditeur. Voir `03-nettoyage-reputation.md`. |

---

## 5. Ce qui n'est pas promis

Cette intervention ne garantit ni un classement, ni une citation dans un moteur de réponse, ni une apparition dans un aperçu IA. Elle garantit seulement que le site dit une chose claire, vérifiable, balisée et lisible sans JavaScript. Le reste dépend des moteurs et du temps.

Aucun compte Search Console ou Bing n'a été créé ni configuré ici : je n'ai pas d'accès à ces comptes. La procédure est fournie, pas exécutée.
