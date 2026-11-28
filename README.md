# Abdul Hadi — portfolio

A lead-generation portfolio for an independent full-stack & AI developer.

**Page flow:** hero (offer + 3D keypad) → services → case studies with real screenshots → mobile apps →
process → about → FAQ → qualifying contact form (project type, budget, timeline) + WhatsApp.

The hero object is a small mechanical macropad rendered in plain WebGL2 (`src/lib/keypad-engine.js`, no
three.js). Keys react to the pointer and to the visitor's real keyboard (try A or H), and the green
"hire ↵" key scrolls to the contact form. It only draws frames while something moves, and a pre-rendered
poster (`public/keypad-poster.webp`) is shown instantly and used as the fallback when WebGL is missing.

Palette: navy `#22425f`, green `#73c94a`, ink `#191716`, paper `#f3f6f4`. Type: Archivo, Inter, JetBrains Mono.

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

All copy lives in **`src/data/portfolio.js`**: profile and contact links, services, case studies,
more work, apps, process, experience, toolbox, FAQ and the form's options. Entries marked `EDIT`
describe business terms (process, FAQ answers) — make sure they match how you work.

Case-study screenshots live in `public/work/`, app screenshots in `public/projects/`.
