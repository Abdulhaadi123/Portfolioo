# Abdul Hadi — portfolio

A lead-generation portfolio for an independent full-stack & AI developer.

**Page flow:** hero (3D device showcase) → 3D layer explorer → services → case studies → project library →
AI-powered mobile apps (auto-scrolling carousel) → process → about → FAQ → qualifying contact form + WhatsApp.

**Hero:** `src/lib/device-scene.js` renders a laptop, a tablet and a phone on a glossy studio floor with
real-time reflections and contact shadows (plain WebGL2, no three.js). The screens show real project
screenshots (`public/work/`, `public/projects/`) and cross-fade every few seconds; the camera drifts slowly,
follows the pointer and turns as the page scrolls. `public/devices-poster.webp` paints instantly and is the
fallback when WebGL is unavailable. Change what appears on each device in `src/components/DeviceShowcase.jsx`.

**Expertise:** `src/lib/stack-model.js` draws an exploded six-layer product model (interface, API, AI, mobile,
data, cloud) with previous/next arrows, layer tabs, autoplay and callouts.

Both scenes render only while on screen, cap the pixel ratio and respect reduced motion.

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
