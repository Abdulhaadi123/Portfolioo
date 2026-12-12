import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { caseStudies, moreWork, profile } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";
import BrowserShot from "@/components/ui/BrowserShot";

function Did({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((d) => (
        <li key={d} className="flex gap-2.5 leading-relaxed text-ink-2">
          <Check size={17} strokeWidth={2.4} className="mt-1 shrink-0 text-green-2" />
          {d}
        </li>
      ))}
    </ul>
  );
}

/** Primary action is the full case study; the live site stays one click away. */
const Links = ({ c, className = "" }) => (
  <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}>
    <Link href={`/work/${c.id}`} aria-label={`Read the case study: ${c.title}`} className="link inline-flex items-center gap-1.5">
      Read the case study <ArrowRight size={16} />
    </Link>
    <a href={c.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-muted transition-colors hover:text-navy">
      Visit live site <ArrowUpRight size={15} />
    </a>
  </div>
);

const Meta = ({ c }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
    <span className="font-semibold text-navy">{c.client}</span>
    <span className="size-1 rounded-full bg-rule-2" />
    <span className="text-muted">{c.sector}</span>
  </p>
);

/** Compact three-card version for the home page. */
function Featured() {
  const picks = caseStudies.slice(0, 3);
  return (
    <section id="work" aria-labelledby="work-h" className="section bg-white">
      <div className="container-x">
        <SectionHeader
          eyebrow="Case studies"
          title={<span id="work-h">Products in production, built for real clients.</span>}
          intro="Live work across healthcare, sales, collectibles, e-commerce and construction."
          action={
            <Link href="/work" className="link inline-flex items-center gap-1.5">
              View all work <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14">
          {picks.map((c) => (
            <article key={c.id} className="card card-hover reveal flex flex-col p-5">
              <BrowserShot c={c} href={`/work/${c.id}`} sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 100vw" />
              <div className="flex flex-1 flex-col px-1 pt-6">
                <Meta c={c} />
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-3 line-clamp-4 leading-relaxed text-muted">{c.headline}</p>
                <Links c={c} className="mt-auto pt-6" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Work({ compact = false, showHeader = true }) {
  if (compact) return <Featured />;
  const featured = caseStudies.slice(0, 2);
  const rest = caseStudies.slice(2);
  // Three across when the cards fill complete rows; otherwise two across, so no card is left alone on the last row.
  const threeAcross = rest.length % 3 === 0;
  const restGrid = threeAcross ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  const restSizes = threeAcross
    ? "(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
    : "(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw";

  return (
    <section id="work" aria-labelledby={showHeader ? "work-h" : undefined} aria-label={showHeader ? undefined : "Case studies"} className={`section bg-mist ${showHeader ? "" : "!pt-14 lg:!pt-20"}`}>
      <div className="container-x">
        {showHeader && (
          <SectionHeader
            eyebrow="Case studies"
            title={<span id="work-h">Products in production, built for real clients.</span>}
            intro="A selection of live work across healthcare, sales, collectibles, e-commerce and construction."
          />
        )}

        {!showHeader && <h2 className="sr-only">Case studies</h2>}
        <div className={`space-y-6 ${showHeader ? "mt-14 lg:mt-16" : ""}`}>
          {featured.map((c, i) => (
            <article key={c.id} className={`card grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10 ${i === 0 && !showHeader ? "" : "reveal"}`}>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                <Meta c={c} />
                <h3 className="mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-[2.25rem] sm:leading-[1.1]">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{c.headline}</p>
                <div className="mt-7">
                  <Did items={c.did} />
                </div>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {c.stack.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                <Links c={c} className="mt-7" />
              </div>
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
                <BrowserShot c={c} href={`/work/${c.id}`} sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 100vw" />
              </div>
            </article>
          ))}
        </div>

        <div className={`mt-6 grid gap-6 ${restGrid}`}>
          {rest.map((c) => (
            <article key={c.id} className="card card-hover reveal flex flex-col p-5 sm:p-6">
              <BrowserShot c={c} href={`/work/${c.id}`} sizes={restSizes} />
              <div className="flex flex-1 flex-col px-1 pt-6">
                <Meta c={c} />
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.headline}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.stack.slice(0, 4).map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                <Links c={c} className="mt-auto pt-6" />
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-6 flex flex-col gap-6 rounded-2xl bg-navy-2 p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.7rem]">Building something like this?</p>
            <p className="mt-2 leading-relaxed text-white/70">
              Tell me what you have in mind. I reply {profile.replyTime} with questions, a proposed approach and next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Start a project
            </Link>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              Message me on WhatsApp
            </a>
          </div>
        </div>

        <div className="card reveal mt-6 p-2 sm:p-3">
          <p className="label px-4 pb-2 pt-4 sm:px-5">Additional projects</p>
          <ul>
            {moreWork.map((m) => (
              <li key={m.title} className="border-t border-rule first:border-t-0">
                <a
                  href={m.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 rounded-xl px-4 py-4 transition-colors hover:bg-mist sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-5"
                >
                  <span className="text-lg font-semibold sm:col-span-3">{m.title}</span>
                  <span className="text-muted sm:col-span-5">{m.note}</span>
                  <span className="text-sm text-faint sm:col-span-3">{m.stack}</span>
                  <ArrowUpRight size={18} className="hidden justify-self-end text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
