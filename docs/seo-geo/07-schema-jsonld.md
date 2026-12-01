# Données structurées (schema.org)

Règle appliquée : **le balisage décrit ce qui est visible, et rien d'autre**. Aucun type n'est ajouté dans l'espoir d'un enrichissement de résultat. Validation : chaque bloc JSON-LD de l'export est parsé, et les textes de la FAQ sont comparés au HTML visible.

---

## 1. Ce qui est déclaré, et sur quelle page

| Type | Où | Rôle |
| --- | --- | --- |
| `Person` | Graphe global, donc sur toutes les pages | Décrit Rosaire Kakpo une seule fois |
| `WebSite` | Graphe global | Nomme le site, sa langue, son éditeur et son auteur |
| `ProfilePage` | `/a-propos/` uniquement | Page consacrée à une personne, avec `mainEntity` vers la `Person` |
| `BreadcrumbList` | Toutes les pages internes | Chemin lisible dans les résultats |
| `FAQPage` | `/a-propos/` | Cinq questions, cinq réponses visibles |
| `ItemList` | `/projets/` | Les douze projets, six avec URL |
| `CreativeWork` | Chaque étude de cas | Auteur, contributeur, technologies, année |

Il n'y a **pas** de `SoftwareApplication`, pas d'`AggregateRating`, pas d'`Review`, pas de `Event`, pas de `Article` : rien de tel n'existe sur le site, en déclarer serait un mensonge.

---

## 2. `Person`, décrite une seule fois

```json
{
  "@type": "Person",
  "@id": "https://kakpo-rosaire.vercel.app/#person",
  "name": "Rosaire Kakpo",
  "givenName": "Rosaire",
  "familyName": "Kakpo",
  "alternateName": "THE KRAFTER",
  "url": "https://kakpo-rosaire.vercel.app/",
  "mainEntityOfPage": "https://kakpo-rosaire.vercel.app/a-propos/",
  "image": "https://kakpo-rosaire.vercel.app/images/portrait-hero.jpg",
  "jobTitle": "Frontend Developer × UI/UX Designer",
  "description": "(phrase d'identité, identique au bloc de réponse de la page À propos)",
  "email": "mailto:kakporosaire953@gmail.com",
  "sameAs": ["https://github.com/kakporosaire953-creator"],
  "address": { "@type": "PostalAddress", "addressLocality": "Cotonou", "addressCountry": "BJ" },
  "nationality": { "@type": "Country", "name": "Bénin" },
  "knowsLanguage": ["fr", "en"],
  "knowsAbout": ["Frontend development", "UI/UX design", "React", "Next.js", "TypeScript", "…"],
  "affiliation": [
    { "@type": "EducationalOrganization", "name": "Institut Universitaire Les Cours Sonou", "description": "Deuxième année d'études." },
    { "@type": "EducationalOrganization", "name": "FLLAC", "description": "Deuxième année d'anglais." },
    { "@type": "Organization", "name": "The InnerBuild" },
    { "@type": "Organization", "name": "Excellence Team" },
    { "@type": "Organization", "name": "Lynus Labo" }
  ]
}
```

Points de vigilance respectés :

- `sameAs` ne contient **qu'un** profil confirmé. Aucune URL inventée.
- `knowsAbout` liste uniquement des technologies réellement utilisées sur le site ou dans les projets documentés, pas une liste de souhaits.
- `affiliation` décrit les deux formations **en cours** ; il n'est dit nulle part qu'un diplôme est obtenu.
- Aucun `alumniOf`, aucun `award` : rien n'est confirmé sous cette forme.
- `image` pointe vers le vrai portrait, pas vers l'affiche Open Graph.

Sur `/a-propos/`, le `ProfilePage` et le `FAQPage` **référencent** cette personne par `@id` au lieu de la redécrire. C'est ce qui empêche deux versions de la même entité de diverger.

---

## 3. `WebSite`

```json
{
  "@type": "WebSite",
  "@id": "https://kakpo-rosaire.vercel.app/#website",
  "url": "https://kakpo-rosaire.vercel.app/",
  "name": "THE KRAFTER",
  "alternateName": "Rosaire Kakpo Portfolio",
  "inLanguage": ["fr", "en"],
  "description": "(description du site)",
  "publisher": { "@id": "…#person" },
  "author": { "@id": "…#person" }
}
```

---

## 4. `ProfilePage` (page À propos)

```json
{
  "@type": "ProfilePage",
  "@id": "https://kakpo-rosaire.vercel.app/a-propos/#profilepage",
  "url": "https://kakpo-rosaire.vercel.app/a-propos/",
  "name": "À propos de Rosaire Kakpo — Parcours, Frontend & UI/UX | THE KRAFTER",
  "inLanguage": "fr",
  "isPartOf": { "@id": "…#website" },
  "mainEntity": { "@id": "…#person" },
  "about": { "@id": "…#person" }
}
```

Ce type n'existe que sur cette page. Avant correction, il était injecté sur les huit pages, ce qui revient à déclarer huit pages de profil concurrentes.

---

## 5. `FAQPage` (page À propos)

```json
{
  "@type": "FAQPage",
  "@id": "https://kakpo-rosaire.vercel.app/a-propos/#faq",
  "inLanguage": "fr",
  "isPartOf": { "@id": "…#website" },
  "mainEntity": [
    { "@type": "Question", "name": "Que fait Rosaire Kakpo ?", "acceptedAnswer": { "@type": "Answer", "text": "…" } },
    { "@type": "Question", "name": "Quelles sont ses spécialités ?", "acceptedAnswer": { "@type": "Answer", "text": "…" } },
    { "@type": "Question", "name": "Quels projets a-t-il réalisés ?", "acceptedAnswer": { "@type": "Answer", "text": "…" } },
    { "@type": "Question", "name": "Quelles communautés et quels hackathons ?", "acceptedAnswer": { "@type": "Answer", "text": "…" } },
    { "@type": "Question", "name": "Comment le contacter ?", "acceptedAnswer": { "@type": "Answer", "text": "…" } }
  ]
}
```

Contrôle automatique effectué après chaque build : chaque `name` et chaque `text` de ce bloc doit se retrouver à l'identique dans le texte visible de la page. Résultat actuel : **5 questions, 0 réponse manquante**.

La première question (« Qui est Rosaire Kakpo ? ») est volontairement hors de la FAQ : elle est traitée en `h2` par le bloc de réponse, pour ne pas la répéter.

---

## 6. `ItemList` (page Projets)

```json
{
  "@type": "ItemList",
  "name": "Projets de Rosaire Kakpo",
  "numberOfItems": 12,
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "SkillBridge", "url": "https://kakpo-rosaire.vercel.app/projets/skillbridge/" },
    { "@type": "ListItem", "position": 7, "name": "Aura", "description": "…" }
  ]
}
```

Les six projets réellement documentés portent une `url`. Les six autres n'en ont pas : leur fiche existe sur la page mais n'a pas de page dédiée, et déclarer une URL qui renverrait 404 serait une promesse non tenue. Ils portent donc une `description`.

---

## 7. `CreativeWork` (études de cas)

```json
{
  "@type": "CreativeWork",
  "name": "SkillBridge",
  "headline": "SkillBridge · (accroche)",
  "description": "(résumé)",
  "url": "https://kakpo-rosaire.vercel.app/projets/skillbridge/",
  "image": "(visuel réel ou affiche Open Graph si aucun visuel n'est publié)",
  "dateCreated": "2025",
  "inLanguage": "fr",
  "genre": "Étude de cas",
  "author": { "@type": "Person", "@id": "…#person", "name": "Rosaire Kakpo" },
  "keywords": "React, TypeScript, Supabase, Tailwind CSS",
  "isPartOf": { "@id": "…#website" }
}
```

- `author` : Rosaire Kakpo, pour les projets qu'il a conçus et développés.
- Quand le travail est collectif, un `contributor` est déclaré en plus (nom d'équipe), pour ne pas s'attribuer seul un travail d'équipe.
- `keywords` reprend exactement la pile technique du projet, pas une liste élargie.
- Aucun `offers`, aucun `aggregateRating`, aucune `review`.

---

## 8. `BreadcrumbList`

Présent sur toutes les pages internes. Le premier élément est toujours l'accueil, les suivants reprennent le chemin réel (`/a-propos/`, `/projets/skillbridge/`), dans la forme servie avec slash final.

---

## 9. Validation

| Contrôle | Résultat |
| --- | --- |
| JSON parsable sur les 9 pages testées | 9/9, 0 erreur |
| Types déclarés | `Person+WebSite` (toutes), plus `BreadcrumbList`, `ProfilePage`, `FAQPage`, `ItemList`, `CreativeWork` selon la page |
| FAQ vs texte visible | 5 questions, 5 réponses, 0 écart |
| `@id` cohérents | `#person` et `#website` référencés partout, jamais redéfinis |
| URL dans le balisage | Toutes dans la forme servie avec slash final |
| Validation externe | À faire par le propriétaire sur `validator.schema.org` et le « Résultats enrichis » de la Search Console, une fois le déploiement en ligne (aucun accès compte ici) |

Rappel : un balisage valide ne garantit aucun résultat enrichi. Google décide, et pour une personne physique, la plupart de ces types ne produisent aucun affichage spécial. Ils servent d'abord à la compréhension de l'entité.
