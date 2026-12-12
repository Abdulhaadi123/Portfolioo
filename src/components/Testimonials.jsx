import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { caseStudies, testimonials } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

/** Real client quotes. Renders nothing until at least one finished testimonial exists in src/data/portfolio.js. */
export default function Testimonials({ bg = "bg-white" }) {
  if (!testimonials.length) return null;
  const single = testimonials.length === 1;
  return (
    <section aria-labelledby="proof-h" className={`section ${bg}`}>
      <div className="container-x">
        <SectionHeader eyebrow="Clients" title={<span id="proof-h">What clients say about working together.</span>} />
        <ul className={`mt-12 grid gap-5 lg:mt-14 ${single ? "mx-auto max-w-3xl" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {testimonials.map((t) => {
            const study = t.project && caseStudies.find((c) => c.id === t.project);
            return (
              <li key={t.id} className="card reveal">
                <figure className="flex h-full flex-col p-7 lg:p-8">
                  <Quote size={26} className="text-green-2" aria-hidden />
                  <blockquote className={`mt-4 flex-1 leading-relaxed text-ink-2 ${single ? "text-xl lg:text-2xl" : "text-[17px]"}`}>
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-rule pt-5">
                    <p className="font-semibold">{t.name}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {t.role}, {t.company}
                    </p>
                    {study && (
                      <Link href={`/work/${study.id}`} className="link mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
                        Read the {study.title} case study <ArrowRight size={14} />
                      </Link>
                    )}
                    {t.draft && <p className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">Draft preview, not public</p>}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
