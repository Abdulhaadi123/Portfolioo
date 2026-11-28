import { experiences } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          label="Experience"
          title="Where I've been building."
          subtitle="Product teams where I shipped full-stack features end to end."
        />

        <ol className="border-t border-line">
          {experiences.map((e, i) => (
            <li
              key={e.company}
              className="reveal group grid gap-6 border-b border-line py-10 transition-colors md:grid-cols-12 md:gap-10 md:py-12"
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 font-mono text-sm text-muted">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-line-strong transition-all duration-500 group-hover:w-14 group-hover:bg-green" />
                  <span>{e.period}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.75rem]">{e.company}</h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-2 text-muted">
                  {e.title} · {e.location}
                  {e.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green/15 px-2.5 py-0.5 text-xs font-semibold text-green-deep">
                      <span className="size-1.5 rounded-full bg-green" /> Current
                    </span>
                  )}
                </p>
              </div>
              <ul className="space-y-3 md:col-span-7 md:col-start-6">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-4 leading-relaxed text-ink-soft">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-green" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
