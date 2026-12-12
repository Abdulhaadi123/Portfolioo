import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbLd } from "@/lib/seo";

/**
 * Top of every inner page: breadcrumb trail, one h1, a lead paragraph, optional actions and a side panel.
 * `crumbs` lists the pages after Home, for example [{ name: "Services", path: "/services" }, { name: "SaaS", path: "/services/web" }].
 */
export default function PageHero({ crumbs = [], eyebrow, title, lead, actions, aside, tone = "white" }) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className={`pt-[72px] ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumbs)) }} />
      <div className="container-x pb-14 pt-8 lg:pb-20 lg:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} aria-hidden className="text-faint" />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="font-medium text-ink-2">{c.name}</span>
                ) : (
                  <Link href={c.path} className="transition-colors hover:text-navy">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className={`mt-8 grid gap-10 lg:mt-10 ${aside ? "lg:grid-cols-12 lg:items-center lg:gap-14" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h1>
            {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
