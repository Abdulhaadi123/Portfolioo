import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { engagement, industries, services } from "@/data/portfolio";
import { servicePages } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CtaBand from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Services: web, mobile and AI development",
  description:
    "SaaS and web apps, AI-powered iOS and Android apps, AI integration, APIs and backends, and improvements to existing products. One full-stack developer, fixed-price milestones, and you own the code.",
  path: "/services",
});

const audiences = [
  { title: "Founders and startups", text: "Turn an idea into a launched product with one developer who can take on the whole stack, from the database to the AI." },
  { title: "Agencies", text: "A dependable full-stack partner for client builds, working to your timeline and reporting in plain English." },
  { title: "Product teams and growing businesses", text: "Add AI features, a mobile app or a new module to a product that is already running, without disrupting it." },
];

export default function ServicesPage() {
  const main = services.filter((s) => s.key !== "existing");
  const existing = services.find((s) => s.key === "existing");
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title="Web, mobile and AI development for growing businesses."
        lead="Five ways I can help, often combined in one engagement: a product built from scratch, AI added to what you have, or an existing codebase put back on track."
        actions={
          <>
            <Link href="/contact" className="btn group">
              Start a project <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/work" className="btn btn-outline">
              See the work
            </Link>
          </>
        }
      />

      <section aria-labelledby="all-services-h" className="section bg-mist !pt-14 lg:!pt-20">
        <div className="container-x">
          <h2 id="all-services-h" className="sr-only">All services</h2>
          <ul className="grid gap-6 lg:grid-cols-2">
            {main.map((s, i) => (
              <li key={s.key}>
                <article className="card card-hover group flex h-full flex-col p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy">
                      <span className="size-1.5 rounded-full bg-green" />
                      {s.tag}
                    </span>
                    <span className="font-display text-sm font-semibold text-faint">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{s.pitch}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-rule pt-6">
                    {s.gets.map((g) => (
                      <li key={g} className="flex gap-2.5 leading-relaxed text-ink-2">
                        <Check size={17} strokeWidth={2.4} className="mt-1 shrink-0 text-green-2" />
                        {g}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {servicePages[s.key].stack.slice(0, 5).map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.key}`} className="link mt-auto inline-flex items-center gap-1.5 self-start pt-8">
                    Learn more <ArrowRight size={16} />
                    <span className="sr-only"> about {s.title}</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-navy px-7 py-8 text-white sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-green-3">{existing.tag}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{existing.title}</p>
              <p className="mt-2 leading-relaxed text-white/70">
                Already have a product? I begin with a short code review, then tune performance, refactor without costly rewrites and ship new features.
              </p>
            </div>
            <Link href="/services/existing" className="btn shrink-0">
              Learn more <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="who-h" className="section bg-white">
        <div className="container-x">
          <SectionHeader
            eyebrow="Who I work with"
            title={<span id="who-h">Built for people who need software delivered, not just discussed.</span>}
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            {audiences.map((a) => (
              <li key={a.title} className="card reveal p-7">
                <h3 className="text-xl font-semibold tracking-[-0.015em]">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <p className="label">Sectors I have worked in</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {industries.map((i) => (
                <li key={i} className="chip">{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="engage-h" className="section bg-mist">
        <div className="container-x">
          <SectionHeader
            eyebrow="Ways to work together"
            title={<span id="engage-h">Choose the arrangement that fits the project.</span>}
            intro="Every engagement starts with a free 30-minute call, and the code is yours from day one."
            action={
              <Link href="/process" className="link inline-flex items-center gap-1.5">
                How a project runs <ArrowRight size={16} />
              </Link>
            }
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            {engagement.map((e, i) => (
              <li key={e.title} className="card reveal p-7">
                <span className="grid size-10 place-items-center rounded-full bg-navy font-display text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em]">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
