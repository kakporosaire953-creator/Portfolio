# Ancien site GitHub Pages : inventaire, sort de chaque URL, consolidation

Le site officiel est `https://kakpo-rosaire.vercel.app/`. L'ancien site publié par GitHub Pages sur `https://kakporosaire953-creator.github.io/Portfolio/` doit disparaître de l'index.

---

## 1. Contrainte technique à énoncer clairement

GitHub Pages est un hébergement de fichiers statiques. Il **ne peut pas** émettre de redirection 301. Il n'y a donc, sur ce domaine, que trois états possibles :

| État | Signification pour un moteur |
| --- | --- |
| Page `noindex` accessible | Contenu lu, retiré de l'index, URL toujours connue |
| 404 | Contenu absent, disparition progressive du résultat |
| 410 | Contenu définitivement absent (GitHub Pages n'en émet pas simplement) |

Une balise `<meta http-equiv="refresh">` ou un `location.replace()` **n'est pas** une redirection permanente. Elle est présentée comme telle nulle part dans ce dépôt.

État constaté via l'API GitHub au moment de l'audit : `status: built`, `build_type: legacy`, `source: main`, `path: /`. La page était donc servie depuis la racine du dépôt, sans `noindex`.

---

## 2. Ce qui a été mis en place dans le dépôt

| Fichier | Rôle | Pourquoi |
| --- | --- | --- |
| `index.html` (racine) | Avis `noindex, follow` d'une phrase, avec lien vers le site Vercel | Retirer l'ancienne page de l'index sans mentir sur la nature du procédé |
| `.nojekyll` | Fichier vide | Empêcher GitHub Pages de rendre ce README comme page d'accueil |
| `legacy-pages/README.md` | Inventaire des 18 anciennes URL, sort de chacune, procédure | Laisser une trace vérifiable de la décision |

Aucun autre fichier HTML n'existe à la racine : les anciennes adresses (`about.html`, `projects.html`, `experience.html`, `skills.html`, `contact.html`, `rosaire_kakpo_v2_premium.html`, `/blog/`, `/services/`, `/competences/`) répondent 404 sur `github.io`.

---

## 3. Sort de chaque ancienne URL

| Ancienne URL (`…/Portfolio/`) | Équivalent sur le site actuel | Action | Justification |
| --- | --- | --- | --- |
| `/` | `https://kakpo-rosaire.vercel.app/` | `noindex` maintenant, 404 après extinction | Page d'accueil de l'ancien site |
| `/index.html` | accueil | 404 | Doublon de la racine |
| `/about.html` | `/a-propos/` | 404 | Contenu repris et enrichi sur le nouveau site |
| `/projects.html` | `/projets/` | 404 | Idem |
| `/experience.html` | `/a-propos/` (parcours, hackathons) | 404 | Idem |
| `/skills.html` | `/competences/` | 404 | Idem |
| `/contact.html` | `/contact/` | 404 | Idem |
| `/rosaire_kakpo_v2_premium.html` | accueil | 404 | Variante de l'ancien site, aucun contenu unique |
| `/404.html`, `/404/` | aucun | 404 | Page d'erreur, n'a pas d'adresse de remplacement |
| `/a-propos/`, `/projets/`, `/services/`, `/competences/`, `/blog/`, `/contact/` | mêmes chemins sur le domaine Vercel | 404 | Anciennes pages générées, contenu remplacé |
| `/projets/skillbridge/`, `/projets/campusly/`, `/projets/blue-inova/` | mêmes chemins sur le domaine Vercel | 404 | Anciennes études de cas, contenu réécrit depuis |
| `/assets/**`, `/feed.xml`, `/_config.yml`, `/.htaccess`, `/_headers`, `/netlify.toml`, galerie photo | aucun | 404 | Ressources de l'ancien site, sans équivalent |

Aucune de ces URL ne redirige vers une page sans rapport, et notamment pas vers l'accueil par défaut.

---

## 4. Redirections réelles, sur le domaine qui sait les faire

Vercel, lui, sait émettre des 301. Elles sont dans `vercel.json` :

| Ancienne URL | Destination | Code |
| --- | --- | --- |
| `/Portfolio` | `/` | 301 |
| `/Portfolio/:path*` | `/:path*` | 301 |

Le script de build génère en plus, sous `out/Portfolio/…`, treize petits fichiers de renvoi : si un hôte ignorait la configuration de routage, les liens déjà partagés continueraient de fonctionner. Ces fichiers portent `noindex` et une canonique vers la destination.

---

## 5. Ordre des opérations

1. **`noindex` posé** (fait) : la page de renvoi remplace l'ancien site.
2. **Extinction de la source** (propriétaire) : GitHub, Settings, Pages, Source = **None**. Les URL passent en 404.
3. **Attente** : plusieurs semaines pour que les moteurs repassent.
4. **Demande de retrait** (propriétaire, optionnel) : Search Console, Removals, si un résultat persiste. Voir `13-checklist-suppressions-migration.md`.
5. **Surveillance** : recherche `site:kakporosaire953-creator.github.io` doit devenir vide.

---

## 6. Ce que ce dépôt ne peut pas faire

- Désactiver GitHub Pages : réglage de compte.
- Modifier le champ « Website » du dépôt : réglage de dépôt.
- Émettre un 301 sur `github.io` : impossible par nature.
- Retirer un résultat déjà indexé : seul le propriétaire, via la Search Console, ou le temps, le fera.
- Retirer le contenu conservé dans l'historique Git : l'ancien site reste consultable au commit `4d47169`. Ce n'est pas un problème d'indexation (un commit n'est pas une page indexable), c'est une trace d'historique.
