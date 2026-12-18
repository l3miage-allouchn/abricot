# Abricot — Front-end

Interface web d'**Abricot**, un SaaS de gestion de projet collaboratif pour freelances : projets, tâches, assignations, commentaires et tableau de bord personnel.

Projet réalisé dans le cadre de la formation OpenClassrooms (cas fictif). Le back-end est fourni : [dev-react-P10](https://github.com/OpenClassrooms-Student-Center/dev-react-P10).

---

## Fonctionnalités

- **Authentification** : inscription, connexion, déconnexion, pages privées protégées.
- **Mon compte** : modification du nom, de l'e-mail et du mot de passe.
- **Projets** : liste avec progression, création (le créateur devient administrateur), modification, suppression, ajout et retrait de contributeurs.
- **Droits d'accès** :
  - administrateur : modifie le projet et gère les contributeurs (seul le propriétaire peut supprimer le projet) ;
  - contributeur : consulte le projet, crée, modifie et supprime des tâches ;
  - non-membre : aucun accès (page « Accès refusé »).
- **Tâches** : création, modification, suppression, échéance, statut (À faire, En cours, Terminée), priorité, assignation à plusieurs membres, commentaires.
- **Recherche et filtres** : par statut et par texte sur la page projet, par texte sur le tableau de bord.
- **Page projet, 2 vues** : liste par ordre de priorité, ou calendrier par date d'échéance.
- **Tableau de bord**, 3 vues :
  1. tâches assignées, les plus urgentes d'abord ;
  2. Kanban des tâches du mois par statut ;
  3. projets où j'ai des tâches, les plus urgents d'abord.
- **Page 404** dans le style de l'application.

---

## Installation

### Prérequis

- Node.js 20 ou plus, npm
- Le back-end installé et lancé sur `http://localhost:8000`

### 1. Back-end

```bash
git clone https://github.com/OpenClassrooms-Student-Center/dev-react-P10 abricot-backend
cd abricot-backend
cp .env.example .env          # puis remplacer la valeur de JWT_SECRET
npm install
npx prisma generate
npx prisma migrate deploy
npm run seed                  # données de démonstration
npm run dev                   # API sur http://localhost:8000 (doc : /api-docs)
```

### 2. Front-end

```bash
cd abricot-frontend
cp .env.example .env.local    # API_URL=http://localhost:8000
npm install
npm run dev                   # http://localhost:3000
```

### Comptes de démonstration

Créés par le seed du back-end : `alice@example.com`, `bob@example.com`, `caroline@example.com`… Mot de passe : `P@ssword123`.

### Scripts

| Commande                          | Rôle                                          |
| --------------------------------- | --------------------------------------------- |
| `npm run dev`                     | Serveur de développement                      |
| `npm run build`                   | Build de production (vérifie aussi les types) |
| `npm start`                       | Lance le build de production                  |
| `npm run lint`                    | Analyse ESLint (qualité et accessibilité)     |
| `npm run format` / `format:check` | Formatage Prettier                            |

---

## Choix techniques

### Architecture « Backend For Frontend » et sécurité

Le navigateur ne communique jamais directement avec l'API :

```
Navigateur ──(cookie httpOnly)──▶ Serveur Next.js ──(Authorization: Bearer)──▶ API :8000
```

- Le token JWT renvoyé par l'API est stocké dans un **cookie `httpOnly`** (illisible en JavaScript, donc protégé du vol par XSS), `sameSite=lax` (protection CSRF) et `secure` en production. Il n'est jamais placé dans le `localStorage`.
- Les appels à l'API sont faits côté serveur (Server Components et Server Actions) par une fonction unique, `src/lib/api.ts`, qui ajoute l'en-tête `Authorization` et centralise la gestion des erreurs.
- `src/proxy.ts` redirige vers `/login` toute page privée demandée sans session. L'API vérifie en plus la signature du token à chaque requête (défense en profondeur).
- Les formulaires sont validés **côté serveur** avec Zod, avec les mêmes règles que le back-end.
- La variable `API_URL` n'a pas le préfixe `NEXT_PUBLIC_` : elle n'est jamais envoyée au navigateur.

### Rendu et données

- **App Router** de Next.js : les pages sont des Server Components (moins de JavaScript envoyé au navigateur) ; seuls les composants interactifs sont des Client Components (`"use client"`).
- **Server Actions** + `useActionState` pour les formulaires : pas de route API intermédiaire, et les formulaires fonctionnent même avant le chargement du JavaScript.
- Filtres, recherche et vue du tableau de bord sont stockés dans l'**URL** (`?status=TODO&q=api`, `?view=kanban`) : liens partageables, bouton « retour » fonctionnel.
- Le tri « les plus urgents d'abord » est fait côté front (`src/lib/tasks.ts`) : priorité, puis échéance la plus proche, tâches terminées en dernier. Le tri du back-end étant alphabétique, il ne pouvait pas être utilisé.

### Accessibilité (WCAG 2.1 AA)

- Structure sémantique (`header`, `nav`, `main`, `footer`, titres hiérarchisés), `lang="fr"`, un titre de page unique par page.
- Lien d'évitement « Aller au contenu », navigation complète au clavier, focus toujours visible.
- Formulaires : libellés reliés aux champs, erreurs liées par `aria-describedby` et annoncées (`role="alert"`).
- Modales construites sur l'élément natif `<dialog>` (focus piégé, fermeture avec Échap) ; commentaires dépliables avec `<details>`.
- `alt` sur toutes les images (vide pour les images décoratives).
- Contrastes vérifiés : l'orange de la maquette (`#D3590B`, 4:1 sur blanc) est remplacé par `#B54708` (5,4:1) pour les textes.
- Audit automatisé axe-core (moteur de Lighthouse) : aucune violation WCAG 2.1 A/AA sur toutes les pages et modales.

### Responsive

Approche « mobile d'abord » avec les points de rupture Tailwind (`md`, `lg`). Sur mobile, le menu passe sous le logo, les grilles et le Kanban passent sur une colonne, et le visuel de connexion est masqué.

---

## Dépendances

| Paquet                                  | Justification                                                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `next`, `react`, `react-dom`            | Framework imposé par la spécification.                                                                                                      |
| `zod`                                   | Validation des formulaires côté serveur : on ne fait jamais confiance aux données du client. Fournit aussi les messages d'erreur par champ. |
| `clsx`                                  | Moins de 1 ko : rend lisibles les classes CSS conditionnelles (états actif, variantes de bouton).                                           |
| `typescript`, `@types/*`                | Typage des données de l'API : erreurs détectées avant l'exécution.                                                                          |
| `tailwindcss`, `@tailwindcss/turbopack` | Les design tokens de la maquette deviennent des classes utilitaires.                                                                        |
| `eslint`, `eslint-config-next`          | Qualité du code et règles d'accessibilité (`jsx-a11y`).                                                                                     |
| `prettier`, `eslint-config-prettier`    | Formatage uniforme, sans conflit avec ESLint.                                                                                               |

Aucune librairie de requêtes ni de gestion d'état : les données sont chargées côté serveur, ce n'était pas nécessaire.

---

## Organisation du code

```
src/
├─ actions/        Server Actions (auth, profil, projets, tâches)
├─ app/
│  ├─ (auth)/      pages publiques : connexion, inscription
│  ├─ (app)/       pages connectées : tableau de bord, projets, compte (layout avec menu)
│  ├─ logout/      nettoyage d'une session expirée
│  └─ not-found.tsx
├─ components/
│  ├─ layout/      en-tête, menu, pied de page, lien d'évitement
│  ├─ projects/    carte et modale de création de projet
│  └─ ui/          composants réutilisables (Button, Tag, Modal, FormField…)
├─ lib/            client API, session, validation, tri des tâches, formatage
├─ types/          types TypeScript des données de l'API
└─ proxy.ts        protection des routes
```

---

## Écarts assumés avec la maquette

- **Mon compte** : deux formulaires (informations, mot de passe), car l'API exige le mot de passe actuel pour en définir un nouveau.
- **Tâches** : ajout d'un champ « Priorité », nécessaire au tri par urgence demandé par la spécification.
- **Tableau de bord** : trois vues (Liste, Kanban, Projets), comme l'exige la spécification.
- **Génération automatique de tâches** : le bouton « IA » et sa modale sont intégrés comme dans la maquette, mais la génération n'est pas branchée (exclue de l'étape d'intégration, et sans route prévue par l'API). L'envoi affiche un message d'information.
- **Vue « Calendrier »** de la page projet : les tâches sont regroupées par jour d'échéance, dans l'ordre chronologique.
- **Hors périmètre** : « Mot de passe oublié » (non prévu par la spécification ni par l'API).
- **Ajouts** : page 404, versions mobile et tablette (absentes de la maquette).
