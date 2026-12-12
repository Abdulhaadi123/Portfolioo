import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { caseStudies, moreWork } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const host = (url) => new URL(url).hostname.replace(/^www\./, "");

/** Screenshot in a clean browser frame. Decorative twin of the text link, so hidden from assistive tech. */
function Shot({ c, sizes }) {
  return (
    <a href={c.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="group block">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[inset_0_0_0_1px_var(--color-rule),var(--shadow-soft)] transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_1px_var(--color-rule-2),var(--shadow-lift)]">
        <div className="flex items-center gap-3 border-b border-rule bg-mist/70 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rule-2" />
            <span className="size-2.5 rounded-full bg-rule-2" />
            <span className="size-2.5 rounded-full bg-rule-2" />
          </span>
          <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-xs text-muted shadow-[inset_0_0_0_1px_var(--color-rule)]">
            {host(c.link)}
          </span>
          <span className="w-[42px]" />
        </div>
        <Image
          src={c.image}
          alt=""
          width={c.w}
          height={c.h}
          sizes={sizes}
          className="block aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.012]"
        />
      </div>
    </a>
  );
}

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

const Meta = ({ c }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
    <span className="font-semibold text-navy">{c.client}</span>
    <span className="size-1 rounded-full bg-rule-2" />
    <span className="text-muted">{c.sector}</span>
  </p>
);

export default function Work() {
  const featured = caseStudies.slice(0, 2);
  const rest = caseStudies.slice(2);
  // Three across when the cards fill complete rows; otherwise two across, so no card is left alone on the last row.
  const threeAcross = rest.length % 3 === 0;
  const restGrid = threeAcross ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  const restSizes = threeAcross
    ? "(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
    : "(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw";

  return (
    <section id="work" className="section bg-mist">
      <div className="container-x">
        <SectionHeader
          eyebrow="Case studies"
          title="Products in production, built for real clients."
          intro="A selection of live work across healthcare, sales, collectibles, e-commerce and construction."
        />

        <div className="mt-14 space-y-6 lg:mt-16">
          {featured.map((c, i) => (
            <article key={c.id} className="card reveal grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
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
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="link mt-7 inline-flex items-center gap-1.5">
                  Visit live site <ArrowUpRight size={16} />
                </a>
              </div>
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
                <Shot c={c} sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 100vw" />
              </div>
            </article>
          ))}
        </div>

        <div className={`mt-6 grid gap-6 ${restGrid}`}>
          {rest.map((c) => (
            <article key={c.id} className="card card-hover reveal flex flex-col p-5 sm:p-6">
              <Shot c={c} sizes={restSizes} />
              <div className="flex flex-1 flex-col px-1 pt-6">
                <Meta c={c} />
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{c.headline}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.stack.slice(0, 4).map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="link mt-auto inline-flex items-center gap-1.5 self-start pt-6">
                  Visit live site <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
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
