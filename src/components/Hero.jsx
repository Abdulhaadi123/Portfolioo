import { Check } from "lucide-react";
import { profile, proof } from "@/data/portfolio";
import ModelCanvas from "@/components/ModelCanvas";

const assurances = ["Reply within 24 hours", "Fixed-price milestones", "You own the code"];

export default function Hero() {
  return (
    <section id="top" className="pt-[72px]">
      <div className="container-x grid items-center gap-10 py-12 lg:min-h-[calc(100svh-160px)] lg:grid-cols-12 lg:gap-12 lg:py-10">
        <div className="rise lg:col-span-6">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-mist py-1.5 pl-2.5 pr-4 text-[13px] font-medium text-ink-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            Available for new projects · {profile.location}
          </p>

          <h1 className="mt-7 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
            Web apps and AI features, built to launch.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            I&apos;m Abdul Hadi, a full-stack developer partnering with founders and agencies in the UK, Saudi Arabia,
            the UAE and Australia. I plan, build and launch products with React, Next.js, Node.js and OpenAI.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn">
              Start a project
            </a>
            <a href="#work" className="btn btn-outline">
              View case studies
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.5} className="text-green-2" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise lg:col-span-6" style={{ animationDelay: "120ms" }}>
          <div className="studio relative aspect-[6/5] overflow-hidden rounded-[28px] shadow-[inset_0_0_0_1px_var(--color-rule)]">
            <ModelCanvas />
          </div>
        </div>
      </div>

      <div className="border-y border-rule bg-mist">
        <div className="container-x flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-12">
          <p className="label shrink-0">Selected clients</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {proof.map((p) => (
              <li key={p} className="font-display text-lg font-semibold tracking-[-0.01em] text-ink-2/80 sm:text-xl">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
