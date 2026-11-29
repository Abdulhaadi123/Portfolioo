import { ArrowRight, Check } from "lucide-react";
import { profile, proof } from "@/data/portfolio";
import DeviceShowcase from "@/components/DeviceShowcase";

const assurances = ["Reply within 24 hours", "Fixed-price milestones", "You own the code"];
const stats = [
  { value: "3+", label: "Years building production software" },
  { value: "35+", label: "Web and mobile products shipped" },
  { value: "10", label: "AI-powered apps live in the stores" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[72px]">
      <div className="container-x grid items-center gap-10 pb-12 pt-10 lg:min-h-[calc(100svh-72px-110px)] lg:grid-cols-12 lg:gap-10 lg:py-10">
        <div className="rise lg:col-span-5">
          <p className="eyebrow">AI, web &amp; mobile development</p>

          <h1 className="mt-6 text-[clamp(2.4rem,4.2vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
            AI-powered web and mobile apps,{" "}
            <span className="relative whitespace-nowrap text-navy">
              built to launch.
              <span aria-hidden className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-green" />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m Abdul Hadi, a full-stack developer partnering with founders and agencies in the UK, Saudi Arabia,
            the UAE and Australia. I design and build SaaS platforms, iOS and Android apps, and the AI features inside
            them, from the first call to launch day.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn group">
              Start a project <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#work" className="btn btn-outline">
              View case studies
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.5} className="text-green-2" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise lg:col-span-7" style={{ animationDelay: "120ms" }}>
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[16/11] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.6),0_30px_60px_-30px_rgb(19_42_62/0.35)]"
            style={{ background: "linear-gradient(180deg, #edf1f6 0%, #dfe6ee 100%)" }}
          >
            <DeviceShowcase />
            <p className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-semibold text-ink-2 shadow-sm backdrop-blur sm:bottom-5 sm:left-5">
              <span className="size-1.5 rounded-full bg-green" />
              Live client work, web and mobile
            </p>
          </div>
        </div>
      </div>

      {/* proof */}
      <div className="border-y border-rule bg-mist">
        <div className="container-x grid gap-8 py-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          <dl className="grid grid-cols-3 gap-6 lg:col-span-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[13px] leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-[-0.03em] text-navy">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-10">
            <p className="label">Selected clients</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
              {proof.map((p) => (
                <li key={p} className="font-display text-lg font-semibold tracking-[-0.01em] text-ink-2/80">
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
