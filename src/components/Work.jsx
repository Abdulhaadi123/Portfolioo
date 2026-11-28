import Image from "next/image";
import { caseStudies, moreWork } from "@/data/portfolio";

const pad = (n) => String(n).padStart(2, "0");
const host = (url) => new URL(url).hostname.replace(/^www\./, "");

export default function Work() {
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

        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {caseStudies.map((c, i) => (
            <article key={c.id} className="reveal grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                <p className="meta flex gap-4 text-muted">
                  <span className="text-ink">Case {pad(i + 1)}</span>
                  <span>{c.sector}</span>
                </p>
                <h3 className="mt-5 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{c.title}</h3>
                <p className="mt-4 text-xl leading-snug text-ink-2">{c.headline}</p>

                <p className="meta mt-8 text-muted">What I did</p>
                <ul className="mt-3 space-y-3">
                  {c.did.map((d) => (
                    <li key={d} className="flex gap-3 leading-relaxed text-ink-2">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-[13px] leading-relaxed text-muted">{c.stack.join(" / ")}</p>
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block font-medium">
                  Visit {host(c.link)} ↗
                </a>
              </div>

              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className={`group block self-start lg:col-span-8 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-5"}`}
              >
                <div className="overflow-hidden border border-ink/80 bg-white shadow-[12px_12px_0_0_var(--color-paper-2)] transition-shadow duration-500 group-hover:shadow-[16px_16px_0_0_var(--color-green)]">
                  <div className="flex items-center gap-3 border-b border-ink/80 px-4 py-2.5">
                    <span className="flex gap-1.5">
                      <span className="size-2.5 rounded-full border border-ink/60" />
                      <span className="size-2.5 rounded-full border border-ink/60" />
                      <span className="size-2.5 rounded-full border border-ink/60" />
                    </span>
                    <span className="font-mono text-xs text-muted">{host(c.link)}</span>
                  </div>
                  <Image
                    src={c.image}
                    alt={`${c.title} — screenshot of the live product`}
                    width={c.w}
                    height={c.h}
                    sizes="(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 100vw"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-24 sm:mt-32">
          <p className="meta text-muted">More shipped work</p>
          <ul className="mt-4 border-t border-ink">
            {moreWork.map((m) => (
              <li key={m.title} className="border-b border-rule">
                <a
                  href={m.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 transition-colors hover:bg-paper-2 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="font-display text-2xl font-semibold tracking-[-0.03em] sm:col-span-3">{m.title}</span>
                  <span className="text-ink-2 sm:col-span-5">{m.note}</span>
                  <span className="font-mono text-[13px] text-muted sm:col-span-3">{m.stack}</span>
                  <span aria-hidden className="hidden text-right transition-transform group-hover:translate-x-1 sm:col-span-1 sm:block">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
