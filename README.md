# Personal Academic & Engineering Website

A lightweight, zero-build, privacy-first static website designed for GitHub Pages (`<username>.github.io`).

## Features

- **Privacy-First (Desensitized)**: No personal photos, full legal name, student ID, phone number, campus/street address, or exact GPA/rank.
- **Bilingual (EN / 中文)**: One-click language switching persisted in `localStorage`.
- **Swiss Editorial Minimalist UI**: Light (warm paper) and Dark (obsidian slate) themes, responsive layout, and print-friendly academic styling.
- **Interactive Project Showcase**: Category filtering (`IC & Architecture`, `FPGA & Embedded`, `RF & Signal Processing`, `AI for EDA`) and a technical architecture modal for each project.
- **Zero Build Dependencies**: Pure HTML/CSS/JS — works directly on GitHub Pages or by opening `index.html` locally.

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
        ├── site-data.js   # Edit all text, projects, links, and honors here
        └── app.js         # Rendering, filtering, bilingual, theme & modal logic
```

## How to Maintain Content

All content (bilingual copy, project entries, specs, honors, skills, and links) lives in [`assets/js/site-data.js`](assets/js/site-data.js):

1. **Public Links**: Update `SITE_DATA.config.links.github`, `email` (use a public alias email, never a student-ID email), or `scholar`.
2. **Add/Edit a Project**: Append or modify an entry inside `SITE_DATA.projects`.
3. **Privacy Hygiene Checklist** before committing:
   - Do not add personal photos or ID documents.
   - Do not expose student IDs, phone numbers, dorm/campus addresses, or private institutional emails.

## Deploying to `xxxx.github.io`

1. Create a GitHub repository named `<your-username>.github.io` (or any repo name if deploying as a project site).
2. Initialize git and push:
   ```bash
   git init
   git add .
   git commit -m "feat: initial desensitized academic website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In GitHub repository **Settings → Pages**, choose **Deploy from a branch** → `main` / `(root)`.
