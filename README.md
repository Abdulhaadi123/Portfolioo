# Abdul Hadi — portfolio

A lead-generation portfolio for an independent full-stack & AI developer.

**Page flow:** hero with "what I build" steps beside a pinned 3D device scene → services → case studies →
project library → AI-powered mobile apps (auto-scrolling carousel) → process → about → FAQ → qualifying
contact form + WhatsApp.

**3D scene:** `src/lib/device-scene.js` renders a laptop, a tablet and a phone on a glossy floor with
reflections and contact shadows (plain WebGL2, no three.js). The screens show real project screenshots
(`public/work/`, `public/projects/`) and cross-fade every few seconds. On wide screens the scene stays pinned
while the intro and the four steps scroll; the camera turns to the device that matches each step (laptop for
web, phone for mobile, tablet for AI). It renders only while on screen, caps the pixel ratio and respects
reduced motion; `public/devices-poster.webp` paints instantly and is the fallback without WebGL. Steps live
in `expertise` in `src/data/portfolio.js`; screen images are listed in `src/components/DeviceShowcase.jsx`.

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

All copy lives in **`src/data/portfolio.js`**: profile and contact links, the hero steps, services, case studies,
project library, more work, apps, process, experience, toolbox, FAQ and the form's options. Entries marked `EDIT`
describe business terms (process, FAQ answers); make sure they match how you work.

Case-study screenshots live in `public/work/`, project-library images in `public/library/`, app screenshots in `public/projects/`.
