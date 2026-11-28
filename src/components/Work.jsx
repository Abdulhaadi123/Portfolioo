import Image from "next/image";
import { caseStudies, moreWork } from "@/data/portfolio";

const pad = (n) => String(n).padStart(2, "0");
const host = (url) => new URL(url).hostname.replace(/^www\./, "");

/** Screenshot in a plain browser frame. Decorative duplicate of the text link, so hidden from AT. */
function Shot({ c, sizes, priority = false }) {
  return (
    <a href={c.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="group block">
      <div className="overflow-hidden border border-ink/80 bg-white shadow-[10px_10px_0_0_var(--color-paper-2)] transition-shadow duration-500 group-hover:shadow-[14px_14px_0_0_var(--color-green)]">
        <div className="flex items-center gap-3 border-b border-ink/80 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full border border-ink/50" />
            <span className="size-2.5 rounded-full border border-ink/50" />
            <span className="size-2.5 rounded-full border border-ink/50" />
          </span>
          <span className="truncate font-mono text-xs text-muted">{host(c.link)}</span>
        </div>
        <Image
          src={c.image}
          alt=""
          width={c.w}
          height={c.h}
          sizes={sizes}
          priority={priority}
          className="block aspect-[2/1] h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
      </div>
    </a>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((d) => (
        <li key={d} className="flex gap-3 leading-relaxed text-ink-2">
          <span aria-hidden className="mt-[0.72em] h-px w-3 shrink-0 bg-ink" />
          {d}
        </li>
      ))}
    </ul>
  );
}

export default function Work() {
  const featured = caseStudies.slice(0, 2);
  const rest = caseStudies.slice(2);

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-rule">
          <span className="meta text-muted">02</span>
          <span className="meta text-ink">Selected work</span>
          <span className="meta hidden text-muted sm:inline">Live products, real clients</span>
        </div>

        <h2 className="reveal mt-12 max-w-4xl text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:mt-16">
          Things I&apos;ve built that people use today.
        </h2>

        {/* two featured case studies, large */}
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28">
          {featured.map((c, i) => (
            <article key={c.id} className="reveal grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                <p className="meta flex gap-4 text-muted">
                  <span className="text-ink">Case {pad(i + 1)}</span>
                  <span>{c.sector}</span>
                </p>
                <h3 className="mt-5 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{c.title}</h3>
                <p className="mt-4 text-xl leading-snug text-ink-2">{c.headline}</p>
                <div className="mt-7">
                  <Bullets items={c.did} />
                </div>
                <p className="mt-6 font-mono text-[13px] text-muted">{c.stack.join(" / ")}</p>
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block font-medium">
                  Visit {host(c.link)} ↗
                </a>
              </div>
              <div className={`lg:col-span-8 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-5"}`}>
                <Shot c={c} sizes="(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 100vw" />
              </div>
            </article>
          ))}
        </div>

        {/* the rest, as a calmer three-up grid */}
        <div className="mt-24 grid gap-x-10 gap-y-16 border-t border-ink pt-12 sm:mt-28 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) => (
            <article key={c.id} className="reveal flex flex-col">
              <Shot c={c} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
              <p className="meta mt-7 flex gap-4 text-muted">
                <span className="text-ink">Case {pad(i + 3)}</span>
                <span>{c.sector}</span>
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">{c.title}</h3>
              <p className="mt-3 text-lg leading-snug text-ink-2">{c.headline}</p>
              <details className="group mt-5">
                <summary className="meta inline-flex cursor-pointer items-center gap-2 text-ink hover:text-navy">
                  What I did <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4">
                  <Bullets items={c.did} />
                </div>
              </details>
              <p className="mt-5 font-mono text-[13px] text-muted">{c.stack.join(" / ")}</p>
              <a href={c.link} target="_blank" rel="noopener noreferrer" className="link mt-auto self-start pt-5 font-medium">
                Visit {host(c.link)} ↗
              </a>
            </article>
          ))}
        </div>

        <div className="mt-24 grid gap-6 sm:mt-28 lg:grid-cols-12 lg:gap-10">
          <p className="meta text-muted lg:col-span-4">Also shipped</p>
          <ul className="border-t border-ink lg:col-span-8">
            {moreWork.map((m) => (
              <li key={m.title} className="border-b border-rule">
                <a
                  href={m.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 transition-colors hover:bg-paper-2 sm:grid-cols-8 sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="font-display text-2xl font-semibold tracking-[-0.03em] sm:col-span-2">{m.title}</span>
                  <span className="text-ink-2 sm:col-span-3">{m.note}</span>
                  <span className="font-mono text-[13px] text-muted sm:col-span-2">{m.stack}</span>
                  <span aria-hidden className="hidden text-right transition-transform group-hover:translate-x-1 sm:block">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
