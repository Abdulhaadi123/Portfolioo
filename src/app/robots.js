const SITE = "https://portfolio-react-two.vercel.app";

export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE}/sitemap.xml` };
}
