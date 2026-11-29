"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { expertise, proof } from "@/data/portfolio";
import DeviceShowcase from "@/components/DeviceShowcase";

const assurances = ["Reply within 24 hours", "Fixed-price milestones", "You own the code"];
const stats = [
  { value: "3+", label: "Years building production software" },
  { value: "35+", label: "Web and mobile products shipped" },
  { value: "10", label: "AI-powered apps live in the stores" },
];
const pad = (n) => String(n).padStart(2, "0");

/**
 * Hero + "what I build" steps. On wide screens the 3D device scene stays pinned on the right while the
 * intro and the steps scroll on the left; the camera turns to the device that matches the step in view.
 */
export default function Hero() {
  const stepRefs = useRef([]);
  const [focus, setFocus] = useState(-1);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number(e.target.dataset.index);
          setFocus(i < 0 ? -1 : expertise[i].focus);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="top" className="relative bg-white pt-[72px]">
      <div className="container-x grid gap-x-10 lg:grid-cols-12">
        {/* ---------- intro ---------- */}
        <div
          ref={(el) => (stepRefs.current[0] = el)}
          data-index={-1}
          className="rise flex flex-col justify-center pb-8 pt-10 lg:col-span-5 lg:min-h-[calc(100svh-72px)] lg:py-12"
        >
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

        {/* ---------- pinned 3D stage ---------- */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-[72px] lg:flex lg:h-[calc(100svh-72px)] lg:items-center">
            <div
              className="rise relative -mx-5 aspect-[4/3] w-[calc(100%+2.5rem)] sm:mx-0 sm:aspect-[16/11] sm:w-full lg:-mr-8 lg:w-[calc(100%+2rem)]"
              style={{
                animationDelay: "120ms",
                maskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
              }}
            >
              <DeviceShowcase focus={focus} />
            </div>
          </div>
        </div>

        {/* ---------- what I build ---------- */}
        <ol id="expertise" aria-label="What I build" className="scroll-mt-24 pb-8 lg:col-span-5 lg:pb-[12svh]">
          {expertise.map((s, i) => (
            <li
              key={s.key}
              ref={(el) => (stepRefs.current[i + 1] = el)}
              data-index={i}
              className="flex flex-col justify-center border-t border-rule py-12 lg:min-h-[64svh] lg:border-0 lg:py-16"
            >
              <p className="eyebrow !text-navy">
                {pad(i + 1)} / {s.label}
              </p>
              <h2 className="mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.5rem]">{s.heading}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
              <p className="mt-5 text-[15px] font-medium text-ink-2">{s.tools.join("  ·  ")}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* ---------- proof ---------- */}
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
