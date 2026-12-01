# Anciennes pages GitHub Pages : inventaire et dépublication

Le site officiel de THE KRAFTER est publié **uniquement sur Vercel** :
<https://kakpo-rosaire.vercel.app/>

Le déploiement GitHub Pages de ce dépôt est **retiré du service**. Il ne doit pas
rester une seconde source de vérité, indexable, sur l'identité de Rosaire Kakpo.

## Ce qui est publié ici

La racine du dépôt ne contient plus que le code source dans `krafter/`, la
configuration Vercel (`vercel.json`) et deux fichiers de garde :

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page `noindex, follow` d'une phrase, qui annonce le déménagement et pointe vers le vrai site. |
| `.nojekyll` | Fichier vide, pour que GitHub Pages ne transforme pas ce README en page d'accueil. |

GitHub Pages ne sait pas envoyer de redirection serveur. `index.html` est donc une
page `noindex` avec un indice canonique, **pas** un 301, et il n'est nulle part
présenté comme tel.

## Action manuelle obligatoire (propriétaire du dépôt uniquement)

GitHub Pages ne se désactive que depuis les réglages du dépôt. Aucun fichier du
code ne peut le faire.

1. Ouvrir <https://github.com/kakporosaire953-creator/Portfolio/settings/pages>
2. Dans **Build and deployment → Source**, choisir **None**.
3. Enregistrer. L'adresse `kakporosaire953-creator.github.io/Portfolio/` répond
   alors 404, ce qui est le bon signal pour un contenu définitivement retiré.
4. Une fois le 404 constaté, remplacer le champ **Website** du dépôt
   (<https://github.com/kakporosaire953-creator/Portfolio>) par
   <https://kakpo-rosaire.vercel.app/> : il pointe encore aujourd'hui vers
   l'adresse GitHub Pages, donc vers un site mort.

Aucune de ces deux actions ne peut être faite depuis le code : elles demandent la
session du propriétaire du dépôt.

## Anciennes URL et destination

L'ancien site statique a été supprimé du dépôt. Il reste consultable dans
l'historique Git (commit `4d47169`). Chaque URL ci-dessous doit disparaître de
l'index, et aucune ne redirige vers une page sans rapport.

| Ancienne URL (`…/Portfolio/`) | État | Action | Équivalent sur le nouveau site |
| --- | --- | --- | --- |
| `/` | retiré | `noindex` aujourd'hui, 404 après désactivation de Pages | <https://kakpo-rosaire.vercel.app/> |
| `/index.html` | retiré | 404 après désactivation | accueil |
| `/about.html` | retiré | 404 | `/a-propos/` |
| `/projects.html` | retiré | 404 | `/projets/` |
| `/experience.html` | retiré | 404 | `/a-propos/` (parcours, hackathons) |
| `/skills.html` | retiré | 404 | `/competences/` |
| `/contact.html` | retiré | 404 | `/contact/` |
| `/rosaire_kakpo_v2_premium.html` | retiré | 404 | accueil |
| `/404.html`, `/404/` | retiré | 404 | aucun (page d'erreur) |
| `/a-propos/`, `/projets/`, `/services/`, `/competences/`, `/blog/`, `/contact/` | retiré | 404 | mêmes chemins sur le domaine Vercel |
| `/projets/skillbridge/`, `/projets/campusly/`, `/projets/blue-inova/` | retiré | 404 | mêmes chemins sur le domaine Vercel |

L'ancien site référençait aussi `assets/`, `feed.xml`, `_config.yml`, `.htaccess`,
`_headers`, `netlify.toml` et une galerie photo : plus rien de tout cela n'est
publié.

## Pourquoi aucune redirection

GitHub Pages sert des fichiers statiques et ne peut pas émettre de 301. Les deux
options honnêtes sont donc : une page `noindex` (l'état actuel) ou un 404 après
désactivation de Pages (l'état final recommandé). Les deux sont documentées ici,
plutôt que remplacées par une redirection JavaScript ou
`<meta http-equiv="refresh">` présentée comme une redirection permanente.

## Ce que Vercel ne peut pas faire

Modifier le site Vercel ne retire **aucun** résultat déjà indexé sur
`kakporosaire953-creator.github.io`. Le retrait passe par la désactivation de
GitHub Pages (source du problème), puis, si un résultat persiste, par l'outil
**Removals** de la Search Console. Voir
`/home/user/seo-geo/13-checklist-suppressions-migration.md`.
