# Sakshi Nair — Portfolio

A single-page portfolio built with React 19 + Vite + Tailwind CSS, featuring a persistent animated
avatar of Sakshi pinned in the corner of the screen. The avatar shows a speech bubble that updates
to a short highlight of whichever section (Home, About, Experience, Skills, Projects, Contact) is
currently in view, and a particle-field background rendered with `@react-three/fiber` / three.js.

## Stack

- React 19, Vite 8
- Tailwind CSS 3
- `@react-three/fiber` + three.js (background particle field only — the avatar itself is a flat
  illustrated PNG, not a 3D model)

## Project structure

- `src/App.jsx` — page layout, section order, background particle canvas
- `src/sections/` — one file per section (Hero, About, Experience, Skills, Projects, Contact)
- `src/components/FloatingAvatar.jsx` — the persistent corner avatar + speech bubble
- `src/components/Avatar2D.jsx` — renders the current pose image with a continuous idle float
- `src/assets/poses/` — the illustrated pose images (wave, point, thumbs-up, thinking, envelope)
- `src/data/content.js` — hero copy, project list
- `src/data/highlights.js` — per-section speech-bubble copy
- `src/data/avatarActions.js` — maps each section to which avatar pose shows

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy

This repo is set up for [Vercel](https://vercel.com): import the repo, framework preset "Vite",
build command `npm run build`, output directory `dist`. `vercel.json` includes a catch-all rewrite
to `index.html` in case client-side routing is added later (the site is currently a single page
with anchor-scroll navigation, so it isn't strictly required yet).

## Editing content

- Change hero text / project list → `src/data/content.js`
- Change the avatar's speech-bubble text per section → `src/data/highlights.js`
- Swap an avatar pose image → replace the matching file in `src/assets/poses/` (keep the same
  filename, or update the import in `src/components/Avatar2D.jsx`)
