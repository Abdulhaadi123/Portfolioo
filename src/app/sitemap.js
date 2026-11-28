const SITE = "https://portfolio-react-two.vercel.app";

export default function sitemap() {
  return [{ url: `${SITE}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
