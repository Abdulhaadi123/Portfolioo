# Abdul Hadi — Portfolio

Personal portfolio of Abdul Hadi, MERN Stack Developer & AI Engineer.

**Sections:** Hero · About · Skills · Experience · Projects · Published Mobile Apps · Contact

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
  app/                    layout, page, global styles, generated OG image
  components/             one file per page section
  components/ui/          shared UI (SectionHeading, toaster)
public/
  projects/               mobile-app screenshots used in the Apps section
  Abdul-Hadi-CV.pdf       downloadable CV
```

## Editing content

- **Web projects:** `src/components/Projects.jsx` (`projects` array)
- **Mobile apps:** `src/components/MobileApps.jsx` (`apps` array — add a screenshot to `public/projects/` and the store links)
- **Contact details:** `src/components/Contact.jsx`
