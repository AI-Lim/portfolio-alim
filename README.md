# Alim Bachabi — Portfolio React

Site personnel de Abdel Alim Bachabi (The CreaBuilder).
Stack : **React 18 + Vite**, zéro dépendance externe.

---

## 🚀 Lancer le projet

### Étape 1 — Prérequis
Tu as besoin de [Node.js](https://nodejs.org) version 18 ou plus.
Vérifie avec : `node -v`

### Étape 2 — Installer les dépendances
```bash
npm install
```

### Étape 3 — Lancer en développement
```bash
npm run dev
```
→ Ouvre http://localhost:5173 dans ton navigateur.

### Étape 4 — Builder pour la production
```bash
npm run build
```
→ Les fichiers sont générés dans le dossier `dist/`.

---

## 📁 Structure du projet

```
alim-portfolio/
├── public/
│   └── favicon.svg          ← Icône de l'onglet
├── src/
│   ├── assets/
│   │   └── photo.jpg        ← Ta photo de profil
│   ├── components/
│   │   └── Navbar.jsx       ← Navigation (desktop + mobile hamburger)
│   ├── hooks/
│   │   └── useReveal.js     ← Hook scroll animations
│   ├── sections/
│   │   ├── Hero.jsx         ← Section d'accueil
│   │   ├── About.jsx        ← À propos + badges
│   │   ├── Universe.jsx     ← Constellation interactive
│   │   ├── Projects.jsx     ← Grille de projets
│   │   ├── Services.jsx     ← Offres de services
│   │   ├── Blog.jsx         ← Journal / polaroids
│   │   ├── Contact.jsx      ← Formulaire + infos
│   │   └── Footer.jsx       ← Pied de page
│   ├── App.jsx              ← Composant racine
│   ├── index.css            ← Styles globaux + animations
│   ├── main.jsx             ← Point d'entrée React
│   └── tokens.js            ← Couleurs + toutes les données du site
├── index.html
├── package.json
└── vite.config.js
```

---

## ✏️ Personnaliser le contenu

**Tout le contenu est dans `src/tokens.js`** — c'est le seul fichier à modifier pour changer les textes, projets, services, etc.

### Changer les infos de contact
```js
export const siteData = {
  email:    'ton-email@gmail.com',
  phone:    '+229 ...',
  handle:   '@tonpseudo',
  ...
}
```

### Ajouter un projet
```js
export const projects = [
  {
    tag:   '🚀 Mon tag',
    title: 'Nom du projet',
    desc:  'Description...',
    techs: ['Tech1', 'Tech2'],
    hero:  true, // ← rend la carte plus grande
  },
  ...
]
```

### Changer la photo
Remplace le fichier `src/assets/photo.jpg` par ta nouvelle photo.

---

## 🌐 Mettre en ligne (gratuit)

### Option 1 — Vercel (recommandé)
1. Push le projet sur GitHub
2. Va sur [vercel.com](https://vercel.com)
3. "Import Project" → sélectionne ton repo
4. C'est en ligne automatiquement ✓

### Option 2 — Netlify
1. `npm run build`
2. Glisse le dossier `dist/` sur [netlify.com/drop](https://app.netlify.com/drop)

---

## 🎨 Couleurs

| Variable  | Valeur    | Usage              |
|-----------|-----------|--------------------|
| green     | `#254f24` | Couleur principale |
| lime      | `#bdce5e` | Accent / highlights|
| cream     | `#f5f2eb` | Fond principal     |
| cream2    | `#ede9de` | Fond sections alt  |
| ink       | `#1a1a1a` | Texte principal    |
| ink2      | `#5a5a5a` | Texte secondaire   |
