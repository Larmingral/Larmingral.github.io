# Mingrui Luo — Personal Academic & Engineering Website

A lightweight, zero-build, bilingual static academic homepage hosted on GitHub Pages (`https://larmingral.github.io`).

## Features

- **Academic Standard Edition**: Presents academic identity (Mingrui Luo, Tongji University dual-degree in Microelectronics & Applied Physics), research directions, project timelines synced with the authoritative CV, and manuscripts in preparation — while omitting personal photos, phone numbers, street addresses, and exact GPA/rank.
- **Anti-Scraper Contact Handling**: Email address is assembled dynamically from split segments in JS with one-click copy (`toast` feedback) plus a direct `mailto:` shortcut, keeping raw email strings out of static HTML.
- **Interactive Project Showcase & Architecture Diagrams**: Lead-card + 2-column grid layout with category filtering (`IC & Architecture`, `FPGA & Vision`, `Signal & Modeling`, `AI for EDA`) and a detail modal featuring theme-aware **inline SVG system architecture schematics** and verification specs.
- **Bilingual (EN / 中文) & Dual Theme**: Instant language switching and Light/Dark themes persisted in `localStorage`, plus scroll-spy navigation and print-friendly CSS.
- **Zero Build Dependencies**: Pure HTML/CSS/JS — works directly on GitHub Pages or locally.

## Directory Structure

```text
personal_website/
├── index.html
├── .nojekyll
├── .gitignore
├── README.md
└── assets/
    ├── favicon.svg
    ├── css/
    │   └── styles.css
    └── js/
        ├── site-data.js   # Single source of truth: text, projects, publications, links
        └── app.js         # Rendering, SVG diagrams, scroll-spy, email copy, modal logic
```

## Deploying to `larmingral.github.io`

```bash
git add .
git commit -m "feat: upgrade academic portfolio with SVG diagrams, publications, and CV timeline sync"
git push
```

In GitHub repository **Settings → Pages**, verify **Deploy from a branch** → `main` / `(root)`.
