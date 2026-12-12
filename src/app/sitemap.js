import { caseStudies } from "@/data/portfolio";

const SITE = "https://portfolioo-beta-rouge.vercel.app";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${SITE}/work/${c.id}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
}
