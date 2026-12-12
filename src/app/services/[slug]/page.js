import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { apps, caseStudies, services } from "@/data/portfolio";
import { servicePages } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import BrowserShot from "@/components/ui/BrowserShot";
import Faq from "@/components/Faq";
import VisionExamples from "@/components/VisionExamples";
import VisionImage from "@/components/ui/VisionImage";
import Contact from "@/components/Contact";

// Only the services listed in src/data/portfolio.js exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.key }));

// the "What do you need?" option each service pre-selects on the enquiry form
const projectType = {
  web: "Web app / SaaS",
  mobile: "Mobile app",
  ai: "AI integration",
  vision: "Computer vision",
  backend: "API / backend",
  existing: "Improve an existing app",
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = servicePages[slug];
  if (!p) return {};
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/services/${slug}` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.key === slug);
  const p = servicePages[slug];
  if (!s || !p) notFound();

  const related = p.work.map((id) => caseStudies.find((c) => c.id === id)).filter(Boolean);
  const others = services.filter((x) => x.key !== slug);

  return (
    <main id="main">
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.title, path: `/services/${slug}` },
        ]}
        eyebrow={s.tag}
        title={p.h1}
        lead={p.lead}
        actions={
          <>
            <Link href="/consultation" className="btn group">
              Book a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            {p.showExamples ? (
              <a href="#vision-examples" className="btn btn-outline">
                See example solutions
              </a>
            ) : related.length > 0 || p.showApps ? (
              <a href="#related-work" className="btn btn-outline">
                See related work
              </a>
            ) : (
              <a href="#contact" className="btn btn-outline">
                Discuss your project
              </a>
            )}
          </>
        }
        aside={
          <div className="space-y-5">
            {p.showExamples && <VisionImage priority className="shadow-[0_24px_50px_-20px_rgb(19_42_62/0.55)] ring-1 ring-black/10" />}
            <div className="card bg-mist p-7 sm:p-8">
              <p className="label">Best for</p>
              <ul className="mt-4 space-y-3.5">
                {p.bestFor.map((b) => (
                  <li key={b} className="flex gap-2.5 leading-relaxed text-ink-2">
                    <Check size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-green-2" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      />

      <section aria-labelledby="problems-h" className="section bg-mist !pt-14 lg:!pt-20">
        <div className="container-x">
          <SectionHeader eyebrow="The challenge" title={<span id="problems-h">What usually stands in the way.</span>} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12">
            {p.problems.map((x, i) => (
              <li key={x.title} className="card reveal bg-white p-6 sm:p-7">
                <span className="font-display text-sm font-semibold text-green-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em]">{x.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="included-h" className="section bg-white">
        <div className="container-x">
          <SectionHeader
            eyebrow="What you get"
            title={<span id="included-h">What is included.</span>}
            intro="Typical deliverables. Your proposal lists exactly what applies to your project."
          />
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {p.included.map((x) => (
              <li key={x.title} className="flex gap-4">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-green/25 text-green-ink">
                  <Check size={17} strokeWidth={2.6} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em]">{x.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-14 rounded-2xl bg-mist p-6 sm:p-8">
            <p className="label">Typical tools</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="chip bg-white shadow-[inset_0_0_0_1px_var(--color-rule)]">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.showExamples && <VisionExamples id="vision-examples" bg="bg-mist" />}

      {related.length > 0 && (
        <section id="related-work" aria-labelledby="related-h" className="section bg-mist">
          <div className="container-x">
            <SectionHeader
              eyebrow="Related work"
              title={<span id="related-h">Where this has been done.</span>}
              action={
                <Link href="/work" className="link inline-flex items-center gap-1.5">
                  View all work <ArrowRight size={16} />
                </Link>
              }
            />
            <div className={`mt-12 grid gap-6 ${related.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {related.map((c) => (
                <article key={c.id} className="card card-hover flex flex-col bg-white p-5">
                  <BrowserShot c={c} href={`/work/${c.id}`} sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw" />
                  <div className="flex flex-1 flex-col px-1 pt-5">
                    <p className="label">{c.industry}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                    <p className="mt-2 line-clamp-3 leading-relaxed text-muted">{c.headline}</p>
                    <Link href={`/work/${c.id}`} aria-label={`Read the case study: ${c.title}`} className="link mt-auto inline-flex items-center gap-1.5 self-start pt-5">
                      Read the case study <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            {slug === "ai" && (
              <p className="mt-8 text-lg text-muted">
                There are more AI platforms, from voice agents to clinical scribes, in the{" "}
                <Link href="/work#projects" className="link">project library</Link>.
              </p>
            )}
          </div>
        </section>
      )}

      {p.showApps && (
        <section id="related-work" aria-labelledby="apps-h" className="section bg-mist">
          <div className="container-x">
            <SectionHeader
              eyebrow="Related work"
              title={<span id="apps-h">Apps live on the App Store and Google Play.</span>}
              action={
                <Link href="/work#apps" className="link inline-flex items-center gap-1.5">
                  See all {apps.length} apps <ArrowRight size={16} />
                </Link>
              }
            />
            <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {apps.slice(0, 5).map((a) => (
                <li key={a.title}>
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="card card-hover group flex h-full flex-col bg-white p-4">
                    <div className="overflow-hidden rounded-[18px] border-[4px] border-ink bg-ink">
                      <Image src={a.image} alt={`${a.title} app screenshot`} width={a.w} height={a.h} sizes="(min-width: 1024px) 200px, 45vw" className="block aspect-[9/19.5] w-full rounded-[13px] object-cover object-top" />
                    </div>
                    <p className="mt-4 flex items-center gap-1 font-semibold">
                      {a.title} <ArrowUpRight size={14} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </p>
                    <p className="text-sm text-muted">{a.note} · {a.platforms}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq
        items={p.faqs}
        schema
        bg="bg-white"
        title="Questions before we start."
        intro={`What clients usually ask about ${p.topic}.`}
      />

      <section aria-labelledby="others-h" className="section bg-mist !py-16 lg:!py-20">
        <div className="container-x">
          <h2 id="others-h" className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">Other services</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.key}>
                <Link href={`/services/${o.key}`} className="card card-hover group flex h-full flex-col bg-white p-6">
                  <span className="label">{o.tag}</span>
                  <span className="mt-2 text-lg font-semibold leading-snug tracking-[-0.015em]">{o.title}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-muted">{o.pitch}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy">
                    Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact topic={p.topic} kind="service" defaultType={projectType[slug]} />
    </main>
  );
}
