# Checklist des suppressions et de la migration

Deux sujets distincts, souvent confondus :

1. **Retirer du contenu de l'index** : ce que la Search Console peut faire, temporairement ou définitivement.
2. **Faire disparaître un ancien site** : ce qui se règle à la source, pas dans un outil de recherche.

---

## 1. À retenir avant tout

| Affirmation | Réalité |
| --- | --- |
| « J'ai modifié mon site Vercel, donc l'ancien site GitHub Pages va disparaître » | **Faux.** Deux hébergements distincts. Modifier Vercel ne touche pas `github.io`. |
| « L'outil Removals de la Search Console supprime définitivement une page » | **Faux.** Il masque un résultat pendant environ six mois, le temps que la source soit corrigée. |
| « Un `noindex` retire immédiatement une page » | **Faux.** Effet à la prochaine exploration, donc plusieurs jours à plusieurs semaines. |
| « Un 404 retire une page de l'index » | **Progressivement.** C'est un signal fort, mais pas instantané. |
| « Une redirection meta refresh vaut un 301 » | **Faux.** Ce n'est pas une redirection permanente. |
| « robots.txt supprime une page » | **Faux.** Une page bloquée peut rester indexée sans description. Il faut un `noindex` ou un 404/410. |

---

## 2. Situation de départ

| Élément | État |
| --- | --- |
| Site officiel | `https://kakpo-rosaire.vercel.app/`, indexable, canoniques correctes |
| Ancien site | `https://kakporosaire953-creator.github.io/Portfolio/`, servi depuis la racine du dépôt, sans `noindex` avant cette intervention |
| Anciennes URL | 18 (liste complète dans `legacy-pages/README.md`) |
| Action de code déjà faite | `index.html` à la racine en `noindex, follow`, `.nojekyll`, inventaire documenté |
| Action manquante | Désactivation de GitHub Pages (propriétaire uniquement) |

---

## 3. Checklist, dans l'ordre

### Étape 1 : constater l'état (5 minutes)

- [ ] Ouvrir `https://kakporosaire953-creator.github.io/Portfolio/` dans un navigateur. La page doit afficher l'avis de déménagement, pas l'ancien portfolio.
- [ ] Ouvrir <https://github.com/kakporosaire953-creator/Portfolio/settings/pages> et relever le champ **Source**. S'il n'est pas sur **None**, l'ancien site est encore publié.
- [ ] Sur Google, chercher `site:kakporosaire953-creator.github.io`. Noter les URL listées.

### Étape 2 : couper la source (propriétaire, 2 minutes)

- [ ] GitHub, **Settings**, **Pages**, **Build and deployment**, **Source** = **None**.
- [ ] **Save**.
- [ ] Attendre quelques minutes, puis recharger `…/Portfolio/` : la page doit répondre 404.

C'est l'action décisive. Tout le reste n'est que conséquence.

### Étape 3 : corriger les métadonnées du dépôt (propriétaire, 2 minutes)

- [ ] Sur <https://github.com/kakporosaire953-creator/Portfolio>, bouton **About** (roue dentée).
- [ ] **Website** : remplacer l'ancienne URL GitHub Pages par `https://kakpo-rosaire.vercel.app/`.
- [ ] **Description** : reprendre la phrase courte de `02-identite-numerique.md`.
- [ ] Enregistrer.

Cette étape compte : le champ « Website » est un lien suivi, lu par les moteurs et par les visiteurs du dépôt. Aujourd'hui il pointe vers une adresse morte.

### Étape 4 : Search Console, état des anciennes URL (propriétaire)

- [ ] Propriété vérifiée (voir `12-monitoring-search-console-bing.md`).
- [ ] Menu **Indexation → Pages**, filtrer sur `github.io`.
- [ ] Pour chaque URL encore listée, **Inspecter l'URL** et noter le statut.

### Étape 5 : demandes de retrait, si nécessaire (propriétaire)

À faire uniquement si un résultat persiste après quelques semaines. Deux outils différents :

**Retrait temporaire (masquage, environ six mois)**

- [ ] Search Console, **Indexation → Suppressions**.
- [ ] **Nouvelle demande**, onglet **Masquer temporairement une URL**.
- [ ] Saisir l'URL exacte, par exemple `https://kakporosaire953-creator.github.io/Portfolio/`.
- [ ] Répéter pour chaque URL encore visible.

Limite : c'est un pansement. Sans correction à la source, le résultat revient à l'expiration.

**Retrait définitif (par mise à jour de la source)**

- [ ] La page source doit répondre `noindex` **ou** 404/410.
- [ ] C'est déjà le cas après l'étape 2.
- [ ] Le retrait définitif se produit alors sans autre action, à la prochaine exploration.

**Purge du cache de résultats**

- [ ] Une fois la page en 404 ou en `noindex`, l'outil de suppression permet aussi de rafraîchir l'affichage d'un résultat obsolète. À utiliser seulement après l'étape 2.

### Étape 6 : vérifier la nouvelle version (propriétaire)

- [ ] Search Console, **Inspecter l'URL**, `https://kakpo-rosaire.vercel.app/` : « L'exploration est autorisée », « Le rendu a réussi ».
- [ ] Idem pour `/a-propos/`, puis **Demander une indexation**.
- [ ] **Sitemaps** : `sitemap.xml` en « Réussite », 12 URL détectées.
- [ ] **Pages** : vérifier que `/blog/` apparaît comme exclue par `noindex`, ce qui est voulu.

### Étape 7 : contrôler que `noindex` n'a pas fui sur le nouveau site

- [ ] Sur chaque page du site Vercel, le code source doit contenir `index, follow, max-image-preview:large, max-snippet:-1`.
- [ ] Seules exceptions attendues : `/blog/` (`noindex, follow`) et la page 404 (`noindex, follow`).
- [ ] Si une page indexable porte `noindex`, c'est une régression bloquante : la corriger avant toute autre chose.

Contrôle en ligne de commande :

```bash
for p in "" a-propos/ projets/ services/ competences/ contact/ blog/; do
  printf "%-14s " "/$p"
  curl -s "https://kakpo-rosaire.vercel.app/$p" | grep -o '<meta name="robots" content="[^"]*"' | head -1
done
```

---

## 4. Tableau de décision par URL

| Cas | Action correcte | Action à éviter |
| --- | --- | --- |
| L'URL a un équivalent exact sur le nouveau site, et l'hôte sait rediriger | 301 vers l'équivalent | `noindex` seul |
| L'URL a un équivalent, mais l'hôte ne sait pas rediriger (GitHub Pages) | `noindex` puis 404 | Meta refresh présenté comme un 301 |
| L'URL n'a aucun équivalent, contenu supprimé | 404 (ou 410 si l'hébergeur le permet) | Redirection vers l'accueil |
| L'URL est une page d'erreur | 404 | `noindex` sur une page 200 |
| L'URL est un doublon de paramètres | Canonique vers la version propre | `noindex` systématique |
| Contenu sensible ou personnel à retirer vite | Retrait temporaire **et** correction de la source | Retrait temporaire seul |

Sur l'ancien site, aucune URL n'a d'équivalent servi par le même hôte : toutes tombent donc dans la ligne « `noindex` puis 404 ». Les redirections réelles existent sur le domaine Vercel, qui sait les émettre (`/Portfolio/…` vers `…`). Voir `04-legacy-github-pages.md`.

---

## 5. Calendrier réaliste

| Quand | Quoi |
| --- | --- |
| Jour 1 | Étapes 1 à 3 (constat, coupure, métadonnées du dépôt) |
| Jour 1 à 3 | Étape 4 (inventaire des URL encore indexées) |
| Semaine 1 à 2 | Étape 6 (inspection et demande d'indexation des pages du nouveau site) |
| Semaine 4 | Étape 5, si des résultats `github.io` persistent |
| Mois 2 à 3 | Contrôle final : plus aucune URL `github.io` dans les résultats, toutes les pages du nouveau site indexées |

Les délais dépendent des moteurs. Aucun n'est garanti.

---

## 6. Rappel sur les contenus tiers

Si un contenu hors sujet apparaît ailleurs (site d'école, page de communauté, article), la démarche est une demande à l'éditeur, pas une manipulation. Aucun site tiers n'a été modifié dans cette intervention, et rien ne peut l'être depuis ce dépôt. Détail dans `03-nettoyage-reputation.md`.
