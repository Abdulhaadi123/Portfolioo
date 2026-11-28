import { process } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Process() {
  return (
    <section id="process" className="section bg-navy text-white">
      <div className="container-x">
        <SectionHeader
          dark
          eyebrow="Process"
          title="A clear process from first call to launch."
          intro="You always know what's being built, what it costs and when it ships."
        />
        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[38px] hidden h-px bg-white/15 lg:block" />
          {process.map((p, i) => (
            <li key={p.title} className="reveal relative rounded-2xl bg-white/[0.06] p-7 ring-1 ring-white/10">
              <span className="relative grid size-11 place-items-center rounded-full bg-green font-display text-[15px] font-bold text-ink">
                {i + 1}
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-green-3">{p.time}</p>
              <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
