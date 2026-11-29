import { ArrowRight, BrainCircuit, Gauge, LayoutDashboard, Server, Smartphone } from "lucide-react";
import { services } from "@/data/portfolio";

const icons = [LayoutDashboard, Smartphone, BrainCircuit, Server, Gauge];
const pad = (n) => String(n).padStart(2, "0");

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Services</p>
            <h2 className="h2 mt-4">What I can build for you.</h2>
            <p className="lead mt-5">
              Web, mobile and AI, often in one engagement. Share where your product stands and I&apos;ll recommend the
              most direct path to launch.
            </p>
            <div className="mt-8 rounded-2xl bg-navy p-6 text-white">
              <p className="text-lg font-semibold">Not sure which fits?</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">
                Describe the problem in a few lines and I&apos;ll suggest an approach, free of charge.
              </p>
              <a href="#contact" className="btn mt-5 w-full sm:w-auto">
                Discuss your project <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="reveal group border-t border-rule py-9 first:border-t-0 first:pt-0 last:pb-0">
                <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                    <span className="grid size-14 place-items-center rounded-2xl bg-mist text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                      <Icon size={24} strokeWidth={1.6} />
                    </span>
                    <span className="text-sm font-semibold text-faint sm:pl-1">{pad(i + 1)}</span>
                  </div>
                  <div>
                    <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">{s.title}</h3>
                    <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{s.pitch}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {s.gets.map((g) => (
                        <li key={g} className="flex items-start gap-3 text-[15px] text-ink-2">
                          <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-green" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
