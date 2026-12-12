import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { process } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

/** Four-step process. `detailed` adds what happens in each step (used on /process); the home page shows the short form. */
export default function Process({ detailed = false }) {
  return (
    <section id="process" aria-labelledby="process-h" className="section bg-navy text-white">
      <div className="container-x">
        <SectionHeader
          dark
          eyebrow={detailed ? "The four steps" : "Process"}
          title={<span id="process-h">{detailed ? "What happens at each stage." : "A clear process from first call to launch."}</span>}
          intro="You always know what's being built, what it costs and when it ships."
          action={
            !detailed && (
              <Link href="/process" className="inline-flex items-center gap-1.5 font-semibold text-green-3 underline decoration-green decoration-2 underline-offset-[5px] hover:text-white">
                See how a project runs <ArrowRight size={16} />
              </Link>
            )
          }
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
              {detailed && (
                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[15px] leading-relaxed text-white/80">
                      <Check size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-green-3" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
