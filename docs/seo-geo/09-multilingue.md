# Multilingue : état réel, décision, et ce qu'il faudrait pour aller plus loin

Question posée dans le brief : le français et l'anglais ont-ils des URL distinctes et indexables ? Si les deux doivent se classer indépendamment, faut-il construire une architecture localisée avec hreflang ?

---

## 1. État constaté

| Élément | Réalité du code |
| --- | --- |
| URLs | Une seule URL par page, quel que soit la langue (`/a-propos/`, pas de `/en/a-propos/`) |
| Bascule de langue | Client : `LocaleProvider` change le dictionnaire et met à jour `document.documentElement.lang` |
| Contenu anglais dans le HTML | **Non.** Le HTML servi contient le français ; l'anglais n'apparaît qu'après exécution du JavaScript, sur action de l'utilisateur |
| Titres et descriptions anglais | Écrits et prêts (`data/translations.ts`), mais non servis à un robot |
| `hreflang` | Aucun. C'était le bon choix : déclarer des URL qui n'existent pas est une erreur plus grave que l'absence de `hreflang` |
| Stockage du choix | `localStorage`, clé `krafter:lang` |

---

## 2. Pourquoi je n'ai pas fabriqué `/en/`

Construire maintenant des URL anglaises aurait demandé de rendre le contenu anglais **au serveur**, c'est-à-dire de changer le routage et l'architecture des pages. C'est exactement ce que le brief interdit : ni refonte, ni modification de l'architecture. Le faire à moitié aurait produit :

- des URL `/en/…` servant du HTML français, donc des doublons déguisés ;
- un `hreflang` déclarant des pages qui ne diffèrent pas réellement ;
- un risque de contenu dupliqué entre les deux versions ;
- une bascule de langue cassée pour l'utilisateur.

Le choix retenu est donc : **pas de `hreflang`, pas de fausse URL anglaise**, et une explication.

---

## 3. Ce qui est fait pour ne pas perdre le bénéfice du bilinguisme

| Action | Effet |
| --- | --- |
| `lang="fr"` sur `<html>` | La langue réelle du document servi est déclarée correctement |
| `document.documentElement.lang` mis à jour à la bascule | Un lecteur d'écran ou un outil qui exécute le JS reçoit la bonne langue |
| `inLanguage: ["fr", "en"]` sur le `WebSite`, `knowsLanguage` sur la `Person` | Le bilinguisme est décrit comme une propriété de l'entité, pas comme deux pages |
| `og:locale: fr_FR` + `og:locale:alternate: en_US` | Les partages sociaux savent qu'une version anglaise existe |
| Titres et descriptions anglais écrits et maintenus | Le jour où les URL anglaises existent, le contenu est prêt |
| Métadonnées anglaises jamais servies | Aucune promesse non tenue envers un robot |
| Page Contact en anglais plus courte que la française | Assumé : la version anglaise ne prétend pas être exhaustive |

---

## 4. Si le propriétaire veut deux versions indexables

Voici le chemin, dans l'ordre, sans rien casser. À traiter comme un lot séparé, pas comme un correctif SEO.

1. **Créer un segment de route localisé** : `/fr/…` et `/en/…` (ou garder `/…` en français et ajouter `/en/…`, ce qui évite de casser les URL existantes).
2. **Rendre le dictionnaire côté serveur** : le segment de route détermine la langue, le composant serveur choisit `fr` ou `en` avant le rendu. Le `LocaleProvider` devient un accesseur, pas la source de vérité.
3. **Servir un `lang` correct par version** : `<html lang="fr">` sur `/fr/…`, `<html lang="en">` sur `/en/…`.
4. **Métadonnées par langue** : titre, description, Open Graph et `og:locale` propres à chaque version (le contenu existe déjà dans `data/translations.ts`).
5. **URL canonique auto-référente** sur chaque version : `/fr/a-propos/` pointe vers `/fr/a-propos/`, `/en/about/` vers `/en/about/`.
6. **`hreflang` réciproque** sur chaque page, plus `x-default` vers le français :
   ```html
   <link rel="alternate" hreflang="fr" href="https://…/fr/a-propos/" />
   <link rel="alternate" hreflang="en" href="https://…/en/about/" />
   <link rel="alternate" hreflang="x-default" href="https://…/fr/a-propos/" />
   ```
7. **Sitemap** : chaque version listée, avec ses alternates.
8. **Bascule de langue** : un vrai lien `<a href>` entre les deux versions, pas un bouton JavaScript. C'est ce qui permet à un robot de découvrir l'autre version.
9. **Redirections** : `/a-propos/` vers `/fr/a-propos/` en 301, pour ne pas perdre l'existant.
10. **Contenu réellement traduit** : les études de cas ont déjà un texte anglais complet dans `data/projects.ts`. Rien à inventer.

Tant que les points 1 à 4 ne sont pas faits ensemble, il ne faut pas déclarer d'`hreflang` : un `hreflang` vers une page qui affiche l'autre langue est traité comme une erreur.

---

## 5. Faut-il le faire ?

Arguments pour : deux publics réels, un contenu anglais déjà écrit, des études de cas déjà traduites.

Arguments contre, à ce stade : l'audience principale est francophone (Bénin), le volume de recherche anglophone sur « frontend developer Benin » est faible, et le chantier touche le routage. Le gain principal n'est pas le référencement anglais, c'est la **clarté pour un visiteur anglophone** qui arrive sur une page française.

Recommandation : garder le modèle actuel, et concentrer l'effort sur le contenu français, la Search Console et la disparition de l'ancien site. Le bilinguisme par URL est un lot séparé, à décider sur des données de trafic réelles.

---

## 6. Ce qu'il ne faut pas faire

- Déclarer `hreflang="en"` vers la même URL que le français.
- Créer `/en/` en dupliquant le HTML français.
- Utiliser une redirection automatique par langue du navigateur (`Accept-Language`) : elle casse les liens partagés et empêche l'indexation de l'autre version.
- Traduire à la machine et publier sans relecture.
- Afficher un contenu anglais différent de celui décrit dans les métadonnées anglaises.
