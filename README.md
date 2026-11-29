# Abdul Hadi — portfolio

A lead-generation portfolio for an independent full-stack & AI developer.

**Page flow:** hero (3D model) → 3D layer explorer → services → case studies with live screenshots →
project library (21 client products, filterable, with detail pop-ups) → mobile apps (auto-scrolling carousel) → process → about → FAQ → qualifying contact form + WhatsApp.

The 3D model (`src/lib/stack-model.js`, plain WebGL2, no three.js) is an exploded architectural view of a
product in six glass layers: interface, API, AI, real-time, data and cloud. In the dark hero it turns slowly
and follows the pointer; in the "Expertise" section it is an interactive explorer with previous/next arrows,
a numbered layer list, autoplay with pause, and callouts with leader lines. It renders only while on screen,
caps the pixel ratio, respects reduced motion, and `public/stack-poster.webp` is shown instantly and used as
the fallback when WebGL is unavailable.

Palette: navy `#22425f`, green `#73c94a`, ink `#191716`, mist `#f3f6f4`. Type: Archivo.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19
- Tailwind CSS 4, sonner toasts
- Contact form delivered through [Web3Forms](https://web3forms.com)
- Vercel Analytics

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Editing content

All copy lives in **`src/data/portfolio.js`**: profile and contact links, the 3D stack layers, services, case studies,
project library, more work, apps, process, experience, toolbox, FAQ and the form's options. Entries marked `EDIT`
describe business terms (process, FAQ answers); make sure they match how you work.

Case-study screenshots live in `public/work/`, project-library images in `public/library/`, app screenshots in `public/projects/`.
