import { caseStudies, services } from "@/data/portfolio";
import { SITE_URL as SITE } from "@/lib/site";

export default function sitemap() {
  const now = new Date();
  const page = (path, priority, changeFrequency = "monthly") => ({ url: `${SITE}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.key}`, 0.8)),
    page("/work", 0.9),
    ...caseStudies.map((c) => page(`/work/${c.id}`, 0.7, "yearly")),
    page("/process", 0.7),
    page("/about", 0.7),
    page("/consultation", 0.9),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
  ];
}
