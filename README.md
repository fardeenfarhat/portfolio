# Portfolio

Personal portfolio site for Fardeen Farhat — AI engineer, built with React, Vite, and Tailwind CSS.

Live at: https://fardeenfarhat.github.io/portfolio/

## Overview

A single-page site with four sections: hero/intro, tech stack, work experience, and projects. Content for experience and projects is data-driven — it lives in `experience.json` and `content.json` at the project root and is rendered dynamically, so updating either file updates the site without touching component code.

## Tech stack

- React 18 + Vite
- Tailwind CSS
- react-icons
- Deployed via GitHub Pages (`gh-pages`)

## Project structure

```
portfolio/
├── content.json        # Projects data (name, description, links, tech per project)
├── experience.json      # Work experience entries
├── public/
│   └── Images/           # Project thumbnails referenced in content.json
├── src/
│   ├── assets/           # Profile picture, CV PDF
│   ├── components/
│   │   ├── Hero.jsx        # Intro, bio, contact links, CV download
│   │   ├── Technologies.jsx # Tech stack grid
│   │   ├── Experience.jsx   # Work experience, reads experience.json
│   │   ├── Projects.jsx     # Project cards, reads content.json
│   │   └── Footer.jsx
│   └── App.jsx
└── index.html
```

## Running locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

```bash
npm run deploy
```

Builds and pushes the `dist` folder to GitHub Pages.

## Updating content

- **Projects** — add or edit entries in `content.json`. Each entry needs `id`, `name`, `sh_description`, `image` (path under `public/Images`), `description` (HTML string), `link`, and `technologies`.
- **Experience** — add or edit entries in `experience.json`.
- **Tech stack grid** — edit the `techStack` array directly in `src/components/Technologies.jsx`.

## License

See [LICENSE](LICENSE).
