# Abdul Hadi — Portfolio

Personal portfolio of Abdul Hadi, MERN Stack Developer & AI Engineer.

**Sections:** 3D hero · About · At a glance · Capabilities · Experience · Projects · Published Mobile Apps · Contact

The hero is a scroll-driven **Voxel Morph**: ~400 cubes rebuild themselves from an *AH* monogram into a
browser, server stack, database, neural core, phone and integration hub — one sculpture per layer of the
stack. It is plain WebGL2 (`src/lib/voxel-engine.js`, no three.js), renders only while on screen, caps the
pixel ratio, respects `prefers-reduced-motion` and falls back to a static layout when WebGL is unavailable.

Palette: navy `#22425f` / `#1d3a54`, green `#73c94a`, ink `#191716`, soft grey `#f3f6f4`.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19
- Tailwind CSS 4, lucide-react icons, sonner toasts
- Contact form delivered through [Web3Forms](https://web3forms.com)
- Vercel Analytics

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
src/
  app/                    layout, page, global styles (design tokens), generated OG image
  components/             one file per page section (HeroScene = 3D hero)
  components/ui/          shared UI (SectionHeading, toaster)
  data/portfolio.js       all site content
  lib/voxel-engine.js     dependency-free WebGL2 voxel renderer
public/
  projects/               mobile-app screenshots used in the Apps section
  Abdul-Hadi-CV.pdf       downloadable CV
```

## Editing content

All copy lives in **`src/data/portfolio.js`** — profile & contact details, the six stack layers shown in the
hero, skills, experience, projects, mobile apps (add the screenshot to `public/projects/` with its pixel size)
and the technology strip. Components only render that data.
