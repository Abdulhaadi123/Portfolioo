"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { expertise, proof } from "@/data/portfolio";
import DeviceShowcase from "@/components/DeviceShowcase";
import VisionImage from "@/components/ui/VisionImage";

const DURATION = 6000; // ms each phase stays on screen
const assurances = ["Free 1-hour consultation", "Reply within 24 hours", "You own the code"];
const stats = [
  { value: "5+", label: "Years building production software" },
  { value: "35+", label: "Web and mobile products shipped" },
  { value: "10", label: "AI-powered apps live in the stores" },
];
const pad = (n) => String(n).padStart(2, "0");

// phase 0 is the introduction, phases 1..4 are the "what I build" steps
const PHASES = [{ key: "intro", label: "Overview", focus: -1 }, ...expertise.map((e) => ({ key: e.key, label: e.label, focus: e.focus }))];

/**
 * One-screen hero in the style of the reference: the copy on the left cycles through the introduction and four
 * "what I build" phases on a timer, the 3D device scene on the right turns to the matching device, and segmented
 * progress bars show how long each phase stays. Clicking a segment jumps to that phase.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const fillRefs = useRef([]);
  const jumpRef = useRef(() => {});
  const [phase, setPhase] = useState(0);
  const N = PHASES.length;
  // the vision illustration loads just before its slide comes up, so it never competes with the first paint
  const visionAt = PHASES.findIndex((p) => p.key === "vision");
  const [loadVision, setLoadVision] = useState(false);
  useEffect(() => {
    if (phase >= visionAt - 1) setLoadVision(true);
  }, [phase, visionAt]);

  // timer + progress fill, driven by one rAF loop that only counts time while the hero is visible
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true, raf = 0, last = 0, elapsed = 0, current = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.25 });
    io.observe(sectionRef.current);

    const paint = () => {
      fillRefs.current.forEach((el, i) => {
        if (!el) return;
        const v = i < current ? 1 : i === current ? (reduce ? 1 : Math.min(1, elapsed / DURATION)) : 0;
        el.style.transform = `scaleX(${v})`;
        el.style.backgroundColor = i < current ? "var(--color-navy)" : "var(--color-green)";
      });
    };
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(100, now - last) : 0;
      last = now;
      if (!visible || document.hidden || reduce) return;
      elapsed += dt;
      if (elapsed >= DURATION) {
        elapsed = 0;
        current = (current + 1) % N;
        setPhase(current);
      }
      paint();
    };
    raf = requestAnimationFrame(tick);

    // clicking a segment restarts the clock on that phase
    jumpRef.current = (i) => {
      current = i;
      elapsed = 0;
      setPhase(i);
      paint();
    };
    paint();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [N]);

  const jump = useCallback((i) => jumpRef.current(i), []);

  const state = (i) =>
    i === phase ? "opacity-100 translate-y-0" : `pointer-events-none opacity-0 ${i < phase ? "-translate-y-4" : "translate-y-4"}`;

  return (
    <section id="top" ref={sectionRef} className="relative overflow-hidden bg-white pt-[72px]">
      <div className="relative lg:h-[calc(100svh-72px)] lg:min-h-[600px]">
        {/* ---------- 3D stage: full bleed on the right ---------- */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[640px] sm:aspect-[16/11] lg:absolute lg:inset-y-0 lg:left-[43%] lg:right-0 lg:aspect-auto lg:w-auto lg:max-w-none">
          <div className="hero-stage-mask absolute inset-0">
            <DeviceShowcase focus={PHASES[phase].focus} />
          </div>
          {/* shown during the computer vision phase: what a camera sees once it understands the scene */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 grid place-items-center px-6 transition-all duration-700 ease-out ${
              PHASES[phase].key === "vision" ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          >
            {loadVision && (
              <div className="w-[min(460px,88%)]">
                <VisionImage sizes="460px" className="shadow-[0_24px_60px_-18px_rgb(0_0_0/0.55)] ring-1 ring-white/20" />
              </div>
            )}
          </div>
        </div>

        {/* ---------- copy ---------- */}
        <div className="container-x relative lg:flex lg:h-full lg:items-center">
          <div className="grid pb-6 pt-6 lg:w-[40%] lg:pb-16 lg:pt-0">
            {/* intro */}
            <div className={`[grid-area:1/1] transition-all duration-700 ease-out ${state(0)}`} aria-hidden={phase !== 0} inert={phase !== 0}>
              <p className="eyebrow">AI, computer vision, web &amp; mobile</p>
              <h1 className="mt-6 text-[clamp(2.4rem,4.2vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
                AI-powered web and mobile apps,{" "}
                <span className="relative whitespace-nowrap text-navy">
                  built to launch.
                  <span aria-hidden className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-green" />
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                We&apos;re a team of full-stack, AI and computer vision developers, led by Abdul Hadi, partnering with founders
                and agencies in the UK, Saudi Arabia, the UAE and Australia. We build SaaS platforms, iOS and Android apps,
                and the AI and camera intelligence inside them.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/consultation" className="btn group">
                  Book a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link href="/work" className="btn btn-outline">
                  View case studies
                </Link>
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

            {/* what I build */}
            {expertise.map((s, i) => (
              <div
                key={s.key}
                className={`flex flex-col justify-start [grid-area:1/1] lg:justify-center transition-all duration-700 ease-out ${state(i + 1)}`}
                aria-hidden={phase !== i + 1}
                inert={phase !== i + 1}
              >
                <p className="eyebrow !text-navy">
                  {pad(i + 1)} / {s.label}
                </p>
                <h2 className="mt-5 text-[clamp(2.1rem,3.3vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{s.heading}</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
                <p className="mt-5 text-[15px] font-medium text-ink-2">{s.tools.join("  ·  ")}</p>
                <div className="mt-8">
                  <Link href={`/services/${s.key}`} className="btn btn-outline">
                    Explore this service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- progress steps ---------- */}
        <div className="container-x relative pb-8 lg:absolute lg:inset-x-0 lg:bottom-8 lg:pb-0">
          <div className="flex flex-wrap items-center gap-2">
            <div role="tablist" aria-label="Hero highlights" className="flex flex-wrap items-center gap-2">
            {PHASES.map((p, i) => (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={phase === i}
                aria-label={`Step ${i + 1} of ${N}: ${p.label}`}
                onClick={() => jump(i)}
                className="group py-3.5"
              >
                <span className="block h-1 w-12 overflow-hidden rounded-full bg-navy/20 transition-colors group-hover:bg-navy/35 sm:w-14">
                  <span
                    ref={(el) => (fillRefs.current[i] = el)}
                    className="block h-full w-full origin-left rounded-full bg-green"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </button>
            ))}
            </div>
            <span className="ml-2 text-[13px] font-medium text-muted" aria-live="polite">
              {PHASES[phase].label}
            </span>
          </div>
        </div>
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
