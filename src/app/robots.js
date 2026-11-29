const SITE = "https://portfolioo-beta-rouge.vercel.app";

export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE}/sitemap.xml` };
}
