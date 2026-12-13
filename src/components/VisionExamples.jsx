import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { visionExamples } from "@/data/services";
import SectionHeader from "@/components/ui/SectionHeader";

/**
 * Worked examples of computer vision systems. They are labelled as examples on purpose: they describe what I build,
 * not past clients. `id` lets a page link straight to the section.
 */
export default function VisionExamples({ id = "vision-examples", bg = "bg-mist", showLink = false }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`section ${bg}`}>
      <div className="container-x">
        <SectionHeader
          eyebrow="Computer vision"
          title={<span id={`${id}-h`}>Example solutions: what a camera can do for your business.</span>}
          intro="Worked examples of the systems we build. They are illustrations of the approach, not client projects."
          action={
            showLink && (
              <Link href="/services/vision" className="link inline-flex items-center gap-1.5">
                About computer vision <ArrowRight size={16} />
              </Link>
            )
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14">
          {visionExamples.map((x) => (
            <li key={x.title}>
              <article className="card reveal flex h-full flex-col bg-white p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">Example solution</span>
                  <span className="text-sm text-muted">{x.sector}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">{x.title}</h3>
                <dl className="mt-5 space-y-4 leading-relaxed">
                  <div>
                    <dt className="label">The problem</dt>
                    <dd className="mt-1.5 text-ink-2">{x.challenge}</dd>
                  </div>
                  <div>
                    <dt className="label">What we would build</dt>
                    <dd className="mt-1.5 text-ink-2">{x.build}</dd>
                  </div>
                  <div>
                    <dt className="label">What your team gets</dt>
                    <dd className="mt-1.5 text-ink-2">{x.gets}</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
