import { ArrowRight, Check } from "lucide-react";
import { profile, proof, stackLayers } from "@/data/portfolio";
import ModelCanvas from "@/components/ModelCanvas";

const assurances = ["Reply within 24 hours", "Fixed-price milestones", "You own the code"];
const stats = [
  { value: "3+", label: "Years building production software" },
  { value: "35+", label: "Products shipped for clients" },
  { value: "10", label: "Apps live in the stores" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-night pt-[72px] text-white">
      {/* atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 78% 45%, rgb(34 66 95 / 0.95) 0%, transparent 70%), radial-gradient(40% 50% at 85% 60%, rgb(115 201 74 / 0.12) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(70% 70% at 75% 45%, #000 20%, transparent 75%)",
        }}
      />

      <div className="container-x relative grid items-center gap-6 pb-10 pt-12 lg:min-h-[calc(100svh-72px-120px)] lg:grid-cols-12 lg:gap-8 lg:py-8">
        <div className="rise lg:col-span-6">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pl-2.5 pr-4 text-[13px] font-medium text-white/85 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            Available for new projects · {profile.location}
          </p>

          <h1 className="mt-7 text-[clamp(2.6rem,5.2vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Web apps and AI features, <span className="text-green">built to launch.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            I&apos;m Abdul Hadi, a full-stack developer partnering with founders and agencies in the UK, Saudi Arabia,
            the UAE and Australia. I plan, build and launch products with React, Next.js, Node.js and OpenAI.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn group">
              Start a project <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#work" className="btn btn-ghost-dark">
              View case studies
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/75">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.5} className="text-green" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise relative lg:col-span-6" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto aspect-[12/11] w-full max-w-[640px] lg:-mr-6 lg:max-w-none">
            <ModelCanvas />
          </div>
          <ul aria-hidden className="mx-auto -mt-2 flex max-w-[560px] flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] font-medium text-white/55">
            {stackLayers.map((l) => (
              <li key={l.kind} className="flex items-center gap-1.5">
                <span className="size-2 rounded-full ring-1 ring-white/40" style={{ background: l.color }} />
                {l.title}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* proof */}
      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <div className="container-x grid gap-8 py-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          <dl className="grid grid-cols-3 gap-6 lg:col-span-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[13px] leading-snug text-white/55">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
            <p className="label !text-white/45">Selected clients</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
              {proof.map((p) => (
                <li key={p} className="font-display text-lg font-semibold tracking-[-0.01em] text-white/80">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
