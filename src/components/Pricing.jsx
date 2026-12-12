import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { pricing, services } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

/** Starting prices per service. Renders nothing until at least one finished entry exists in src/data/portfolio.js. */
export default function Pricing({ bg = "bg-mist" }) {
  if (!pricing.length) return null;
  return (
    <section id="pricing" aria-labelledby="pricing-h" className={`section ${bg}`}>
      <div className="container-x">
        <SectionHeader
          eyebrow="Pricing"
          title={<span id="pricing-h">Starting prices, so you can plan a budget.</span>}
          intro="These are starting points for the most common projects. You get an exact written quote after the free consultation, once the scope is clear."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {pricing.map((p) => {
            const s = services.find((x) => x.key === p.key);
            return (
              <li key={p.id} className="card reveal flex flex-col p-7">
                <h3 className="text-lg font-semibold tracking-[-0.015em]">
                  <Link href={`/services/${p.key}`} className="hover:text-navy hover:underline hover:decoration-green hover:decoration-2 hover:underline-offset-4">
                    {s?.title ?? p.key}
                  </Link>
                </h3>
                <p className="mt-5 text-sm font-medium text-muted">Starting from</p>
                <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-navy">{p.from}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-rule pt-5">
                  {p.covers.map((c) => (
                    <li key={c} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-2">
                      <Check size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-green-2" />
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                  <Clock size={15} aria-hidden /> Typical timeline: {p.timeline}
                </p>
                {p.draft && <p className="mt-4 inline-block self-start rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">Draft preview, not public</p>}
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link href="/consultation" className="btn group">
            Get an exact quote in a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="text-sm text-muted">Fixed price per milestone, or a weekly rate for open-ended work.</p>
        </div>
      </div>
    </section>
  );
}
