// The one place the public address lives. Canonical links, the sitemap, robots.txt, structured data and the
// share previews all follow it. NEXT_PUBLIC_SITE_URL in the Vercel project settings overrides this default.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://abdulhaditech.com").replace(/\/$/, "");
