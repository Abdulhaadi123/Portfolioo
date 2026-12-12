import { Clock, KeyRound, ListChecks, UserCheck } from "lucide-react";
import { whyMe } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const icons = [UserCheck, ListChecks, KeyRound, Clock];

/** Why a business can rely on this arrangement: ownership, pricing, code ownership and working hours. */
export default function Why({ bg = "bg-white" }) {
  return (
    <section aria-labelledby="why-h" className={`section ${bg}`}>
      <div className="container-x">
        <SectionHeader
          eyebrow="Why work with me"
          title={<span id="why-h">A straightforward way to get software built.</span>}
          intro="What you can count on from the first call to launch, however large the project."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {whyMe.map((w, i) => {
            const Icon = icons[i];
            return (
              <li key={w.title} className="card reveal p-7">
                <span className="grid size-11 place-items-center rounded-xl bg-navy text-white">
                  <Icon size={20} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em]">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
