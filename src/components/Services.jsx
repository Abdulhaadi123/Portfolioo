import { BrainCircuit, Check, Gauge, LayoutDashboard, Server } from "lucide-react";
import { services } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const icons = [LayoutDashboard, BrainCircuit, Server, Gauge];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="What I can build for you."
          intro="Most engagements combine several of these. Share where your product stands and I'll recommend the most direct path to launch."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <article key={s.title} className="card card-hover reveal flex flex-col p-7 sm:p-9">
                <span className="grid size-12 place-items-center rounded-xl bg-navy text-white">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.pitch}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-rule pt-6 sm:grid-cols-2">
                  {s.gets.map((g) => (
                    <li key={g} className="flex gap-2.5 text-[15px] text-ink-2">
                      <Check size={17} strokeWidth={2.4} className="mt-0.5 shrink-0 text-green-2" />
                      {g}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-mist px-7 py-6 sm:flex-row sm:items-center sm:px-9">
          <p className="text-lg font-medium">Not sure which service fits? Describe the problem and I&apos;ll suggest an approach.</p>
          <a href="#contact" className="btn btn-dark shrink-0">
            Discuss your project
          </a>
        </div>
      </div>
    </section>
  );
}
