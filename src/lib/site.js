// The one place the public address lives. When a custom domain is connected, change this string
// (or set NEXT_PUBLIC_SITE_URL in the Vercel project settings): canonical links, the sitemap, robots.txt
// and the share previews all follow.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolioo-beta-rouge.vercel.app").replace(/\/$/, "");
