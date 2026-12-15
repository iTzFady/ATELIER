# ATELIER — Space, Reimagined

A luxury architectural development landing page for **ATELIER**, a fictional studio crafting contemporary residences in harmony with landscape and light. The site presents a single flagship property — *The Luma Residence, Comporta (Portugal)* — through an editorial, image-led experience.

![ATELIER preview](https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80)

## Overview

This project is a polished, single-page marketing site built to feel like a high-end property brochure: calm typography, generous whitespace, full-bleed photography, and restrained motion. It is fully responsive and designed with accessibility and performance in mind.

### Highlights

- **Editorial hero** with layered imagery, typographic headline, and a clear call to action.
- **Philosophy section** introducing the studio's approach, with key practice figures.
- **Selected Residences** gallery featuring three projects with hover-reveal imagery.
- **Interactive floor plan** — a tabbed, SVG-drawn plan for three levels (Ground / First / Roof) with room labels, dimensions, and a per-level overview.
- **Materials & craft** feature blocks highlighting stone, timber, and metal detailing.
- **Location / setting** section with a stylized SVG map of Comporta, travel times, and coordinates.
- **Private inquiry form** with a refined, accessible form treatment and a local submission acknowledgement state.
- **Scroll-reveal animations** powered by `IntersectionObserver`, with full `prefers-reduced-motion` support.
- **Responsive navigation** with a mobile menu, scroll-aware header styling, and keyboard (Escape) dismissal.

## Tech Stack

- **[React 19](https://react.dev/)** — UI
- **[TypeScript](https://www.typescriptlang.org/)** — type safety
- **[Vite 8](https://vite.dev/)** — dev server and build tool
- **[Tailwind CSS v4](https://tailwindcss.com/)** — utility-first styling (via `@tailwindcss/vite`)
- **[Oxlint](https://oxc.rs/)** — fast linting
- **Self-hosted fonts** — *Cormorant Garamond* (serif) & *DM Sans* (sans), served locally as `woff2` (no Google Fonts runtime dependency)

## Project Structure

```text
.
├── public/
│   ├── fonts/           # Self-hosted woff2 fonts + fonts.css
│   ├── images/          # Local responsive WebP images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── App.tsx          # Page composition & all sections
│   ├── index.css        # Tailwind theme, base styles, animations
│   └── main.tsx         # App entry
├── index.html           # Document shell & preload hints
├── vite.config.ts
├── tsconfig.json
└── package.json
```

The page is intentionally composed in a single `App.tsx` for a small, self-contained landing page: data (navigation, projects, materials, floor plans) lives alongside the section components, and the interactive floor plan is rendered as inline SVG.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (ships with Node)

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Then open the URL printed in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

This runs TypeScript project build (`tsc -b`) followed by a Vite production build. Output is written to `dist/`.

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Design Notes

- **Typography:** Cormorant Garamond brings an editorial, architectural character to headings; DM Sans keeps body and UI legible and modern. Fonts are self-hosted (`public/fonts/`) to avoid third-party requests.
- **Color palette:** a warm, material palette (`paper`, `stone`, `taupe`, `bronze`, `ink`) defined as Tailwind v4 theme tokens in `src/index.css`.
- **Motion:** hero entrance animations and scroll-triggered reveals use eased, transform/opacity-only transitions. Motion is disabled automatically when `prefers-reduced-motion: reduce` is set.
- **Imagery:** photography is served locally as responsive WebP assets (`public/images/`). Replace with project photography for production use.

## Deployment (Vercel)

This is a static Vite site and deploys to [Vercel](https://vercel.com/) with zero configuration.

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Vercel will auto-detect **Vite**. The defaults are correct:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy.

Or deploy from the CLI:

```bash
npx vercel
```

## Customization

- **Content:** edit the `NAV`, `PROJECTS`, `MATERIALS`, and `FLOORS` data at the top of `src/App.tsx`.
- **Branding:** update the name, metadata, and favicon in `index.html` and `public/`.
- **Theme:** adjust color and font tokens in the `@theme` block in `src/index.css`.
- **Images:** swap Unsplash URLs for your own assets (local or hosted).

## License

This project is provided as-is for demonstration/portfolio use. Replace imagery and copy before any commercial use.
