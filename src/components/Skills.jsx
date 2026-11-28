import { competencies, skillGroups } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative bg-surface-alt py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          label="Capabilities"
          title="The toolkit behind every layer."
          subtitle="Day-to-day technologies, rated honestly — the ones I reach for when something has to ship and keep running."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <article key={g.title} className="reveal card card-hover spot p-7 sm:p-8">
              <header className="flex items-center justify-between">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{g.title}</h3>
                <span className="font-mono text-sm text-muted">
                  {String(gi + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
                </span>
              </header>
              <span className="mt-4 block h-[3px] w-10 rounded-full" style={{ background: g.color }} />
              <ul className="mt-7 space-y-5">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="mb-2 flex items-baseline justify-between text-[15px]">
                      <span className="font-medium text-ink-soft">{s.name}</span>
                      <span className="font-mono text-xs text-muted">{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-alt" role="presentation">
                      <div className="h-full rounded-full" style={{ width: `${s.level}%`, background: g.color }} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="reveal mt-16 border-t border-line-strong/60 pt-10">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Core competencies</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {competencies.map((c) => (
              <li key={c} className="chip transition-colors hover:border-green hover:text-ink">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
