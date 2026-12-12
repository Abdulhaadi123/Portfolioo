import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "Abdul Hadi Portfolio";

/** Metadata for an inner page. The layout's title template appends " | Abdul Hadi" to `title`. */
export function pageMetadata({ title, description, path, type = "website" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Abdul Hadi`,
      description,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
    },
    twitter: { card: "summary_large_image", title: `${title} | Abdul Hadi`, description },
  };
}

/** crumbs: [{ name, path }] after Home, which is added here. */
export function breadcrumbLd(crumbs) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
  };
}
