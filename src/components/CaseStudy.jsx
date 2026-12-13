import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { caseStudies } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";
import BrowserShot, { hostOf } from "@/components/ui/BrowserShot";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "solution", label: "What we built" },
  { id: "outcomes", label: "Outcomes" },
];

const pad = (n) => String(n + 1).padStart(2, "0");

function Hero({ c }) {
  const many = c.stats.length > 1;
  return (
    <section id="top" className="bg-white pt-[72px]">
      <div className="container-x pb-10 pt-8 lg:pb-14 lg:pt-12">
        <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-navy">
          <ArrowLeft size={15} /> All case studies
        </Link>

        {c.draft && (
          <p className="mt-6 rounded-xl bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900">
            Draft preview. This case study is hidden from the public site until it is published.
          </p>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Case study · {c.industry}</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em]">{c.title}</h1>
            <p className="lead mt-5 max-w-2xl">{c.headline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.services.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {c.link && (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="btn">
                  Visit live site <ArrowUpRight size={17} />
                </a>
              )}
              <a href="#contact" className={c.link ? "btn btn-outline" : "btn"}>
                Start a similar project
              </a>
            </div>
          </div>

          <dl className={`grid gap-4 lg:col-span-5 ${many ? "sm:grid-cols-2" : ""}`}>
            {c.stats.map((s) => (
              <div key={s.label} className="card flex flex-col-reverse justify-end p-5 sm:p-6">
                <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
                <dd className={`font-display font-semibold tracking-[-0.03em] text-navy ${s.value.length > 6 ? "text-2xl sm:text-[1.7rem]" : "text-4xl sm:text-5xl"}`}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x pb-14 lg:pb-20">
        <BrowserShot c={c} href={c.link} external priority sizes="(min-width: 1280px) 1200px, 100vw" />
      </div>
    </section>
  );
}

const Heading = ({ eyebrow, title, id }) => (
  <>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id} className="h2 mt-4">{title}</h2>
  </>
);

function Body({ c }) {
  return (
    <div className="bg-mist">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <aside className="min-w-0 lg:col-span-3">
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="label">On this page</p>
            <ul className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-rule-2 lg:pb-0">
              {sections.map((s) => (
                <li key={s.id} className="shrink-0">
                  <a
                    href={`#${s.id}`}
                    className="block whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-2 shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:text-navy lg:rounded-none lg:bg-transparent lg:py-2.5 lg:shadow-none"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-20 lg:col-span-9 lg:space-y-24">
          {/* Overview */}
          <section id="overview" aria-labelledby="overview-h">
            <Heading eyebrow="Overview" title="About the project" id="overview-h" />
            <p className="lead mt-6 max-w-3xl !text-ink-2">{c.overview}</p>
            <dl className="card mt-8 grid gap-x-8 gap-y-6 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <dt className="label">Client</dt>
                <dd className="mt-1.5 font-medium">{c.client}</dd>
              </div>
              <div>
                <dt className="label">Industry</dt>
                <dd className="mt-1.5 font-medium">{c.industry}</dd>
              </div>
              <div>
                <dt className="label">Services</dt>
                <dd className="mt-1.5 font-medium">{c.services.join(", ")}</dd>
              </div>
              {c.link && (
                <div>
                  <dt className="label">Live site</dt>
                  <dd className="mt-1.5">
                    <a href={c.link} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 font-medium">
                      {hostOf(c.link)} <ArrowUpRight size={15} />
                    </a>
                  </dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="label">Built with</dt>
                <dd className="mt-2.5 flex flex-wrap gap-2">
                  {c.stack.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </dd>
              </div>
            </dl>
          </section>

          {/* Problem */}
          <section id="problem" aria-labelledby="problem-h">
            <Heading eyebrow="The problem" title="What stood in the way" id="problem-h" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.challenges.map((x, i) => (
                <li key={x.title} className="card p-6 sm:p-7">
                  <span className="font-display text-sm font-semibold text-green-ink">{pad(i)}</span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em]">{x.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Solution */}
          <section id="solution" aria-labelledby="solution-h">
            <Heading eyebrow="The solution" title="What we built" id="solution-h" />
            <ol className="mt-8 divide-y divide-rule-2 border-y border-rule-2">
              {c.solutions.map((x, i) => (
                <li key={x.title} className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-8">
                  <div className="flex items-start gap-4 sm:col-span-5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-semibold text-white">{i + 1}</span>
                    <h3 className="pt-1 text-xl font-semibold leading-snug tracking-[-0.02em]">{x.title}</h3>
                  </div>
                  <p className="pl-[3.25rem] leading-relaxed text-ink-2 sm:col-span-7 sm:pl-0 sm:pt-1">{x.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Outcomes */}
          <section id="outcomes" aria-labelledby="outcomes-h">
            <Heading eyebrow="Outcomes" title="What the work produced" id="outcomes-h" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.outcomes.map((x) => (
                <li key={x.title} className="card flex gap-5 p-6">
                  {x.value ? (
                    <span className="min-w-[3.25rem] font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-navy">{x.value}</span>
                  ) : (
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green/25 text-green-ink">
                      <Check size={18} strokeWidth={2.6} />
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em]">{x.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{x.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-navy-2 p-7 text-lg leading-relaxed text-white/85 sm:p-9 sm:text-xl">{c.closing}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

function Related({ current }) {
  const i = caseStudies.findIndex((c) => c.id === current.id);
  const others = [1, 2, 3].map((k) => caseStudies[(i + k) % caseStudies.length]);
  return (
    <section aria-labelledby="related-h" className="section bg-white">
      <div className="container-x">
        <SectionHeader
          eyebrow="More work"
          title={<span id="related-h">Explore other case studies</span>}
          action={
            <Link href="/work" className="link inline-flex items-center gap-1.5">
              View all case studies <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {others.map((c) => (
            <article key={c.id} className="card card-hover flex flex-col p-5">
              <BrowserShot c={c} href={`/work/${c.id}`} sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 100vw" />
              <div className="flex flex-1 flex-col px-1 pt-5">
                <p className="label">{c.industry}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-2 line-clamp-3 leading-relaxed text-muted">{c.headline}</p>
                <Link
                  href={`/work/${c.id}`}
                  aria-label={`Read the case study: ${c.title}`}
                  className="link mt-auto inline-flex items-center gap-1.5 self-start pt-5"
                >
                  Read the case study <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudy({ c }) {
  return (
    <>
      <Hero c={c} />
      <Body c={c} />
      <Related current={c} />
    </>
  );
}
