"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { heroStats, layers, profile } from "@/data/portfolio";
import { TIMELINE, createVoxelEngine } from "@/lib/voxel-engine";

const pad = (n) => String(n).padStart(2, "0");
const hexToRgb = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const GREEN = [0.45, 0.79, 0.29];
// pedestal glow per sculpture: intro, six layers, outro
const GLOW = [GREEN, ...layers.map((l) => hexToRgb(l.color)), GREEN];

export default function HeroScene() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const barRefs = useRef([]);
  const [active, setActive] = useState(-1);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const engine = createVoxelEngine(canvasRef.current, { glow: GLOW });
    if (!engine) setWebgl(false);

    const progress = () => {
      const r = section.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    };
    let ticking = false;
    const update = () => {
      ticking = false;
      const p = progress();
      engine?.setProgress(p);
      const idx = TIMELINE.activeIndex(p);
      setActive((prev) => (prev === idx ? prev : idx));
      barRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${TIMELINE.layerFill(p, i)})`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    engine?.jump(progress());
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const fine = window.matchMedia("(pointer: fine)");
    const onPointer = (e) => {
      if (fine.matches) engine?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const io = new IntersectionObserver(([en]) => engine?.setVisible(en.isIntersecting));
    io.observe(section);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      io.disconnect();
      engine?.destroy();
    };
  }, []);

  const goTo = (i) => {
    const s = sectionRef.current;
    const p = i < 0 ? 0 : i >= layers.length ? TIMELINE.center(layers.length + 1) : TIMELINE.focus(i);
    window.scrollTo({ top: s.offsetTop + (s.offsetHeight - window.innerHeight) * p, behavior: "smooth" });
  };

  const panel = (i) =>
    active === i
      ? "opacity-100 translate-y-0 blur-0"
      : `pointer-events-none opacity-0 blur-[2px] ${active > i ? "-translate-y-8" : "translate-y-8"}`;

  const current = active >= 0 && active < layers.length ? layers[active] : null;
  const accent = current ? current.color : "#73c94a";

  return (
    <section ref={sectionRef} id="top" data-dark aria-label="Introduction" className="relative h-[640svh] bg-night text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* ---------- atmosphere ---------- */}
        <div aria-hidden className="hero-bg absolute inset-0" />
        <div aria-hidden className="bp-grid-dark hero-grid absolute inset-0" />
        <div
          aria-hidden
          className="absolute right-[-10%] top-1/2 size-[70vmin] -translate-y-1/2 rounded-full opacity-25 blur-[120px] transition-colors duration-1000 lg:right-[8%]"
          style={{ background: accent }}
        />

        <div className="relative mx-auto grid h-full max-w-[1360px] grid-rows-[minmax(0,44%)_minmax(0,1fr)] px-5 pb-[76px] pt-[68px] sm:px-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,13fr)] lg:grid-rows-1 lg:gap-8 lg:pb-[92px] lg:pt-[84px]">
          {/* ---------- 3D viewport ---------- */}
          <div className="relative order-1 min-h-0 lg:order-2">
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label="Interactive 3D sculpture made of cubes that morphs from an AH monogram into a browser, a server stack, a database, a neural network core, a phone and an integration hub as you scroll."
            />
            {!webgl && <Fallback />}

            {/* viewfinder corners + HUD */}
            <div aria-hidden className="pointer-events-none absolute inset-2 hidden sm:block lg:inset-6">
              <span className="hud-corner left-0 top-0 border-l border-t" />
              <span className="hud-corner right-0 top-0 border-r border-t" />
              <span className="hud-corner bottom-0 left-0 border-b border-l" />
              <span className="hud-corner bottom-0 right-0 border-b border-r" />
              <div className="absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                Voxel model · {active < 0 ? "00" : pad(Math.min(active + 1, layers.length))} / {pad(layers.length)}
              </div>
              <div className="absolute bottom-4 right-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                <span className="size-1.5 rounded-full transition-colors duration-500" style={{ background: accent }} />
                {current ? current.model : active < 0 ? "AH · Monogram" : "Full stack · Assembled"}
              </div>
            </div>
          </div>

          {/* ---------- copy ---------- */}
          <div className="relative order-2 grid min-h-0 items-center lg:order-1">
            <div className={`[grid-area:1/1] transition-all duration-700 ease-out ${panel(-1)}`} inert={active !== -1}>
              <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-2 pr-3.5 text-[12px] font-medium text-white/85 backdrop-blur sm:mb-6 sm:text-[13px]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-70 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-green" />
                </span>
                Available for new projects
              </p>
              <h1 className="text-balance text-[2.15rem] font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-[4.1rem] xl:text-[4.7rem]">
                <span className="mb-3 block text-[0.34em] font-medium tracking-[-0.01em] text-white/60 sm:mb-4">
                  {profile.name} — Full-stack &amp; AI engineer
                </span>
                I build products <span className="text-gradient-brand">that ship.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 sm:mt-6 sm:text-lg">
                Scalable web apps, mobile backends and production-grade Generative AI — RAG pipelines, AI agents and
                speech AI — built end to end with React, Next.js, Node.js and MongoDB.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
                <a href="#projects" className="btn-primary group">
                  View my work
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href={profile.cv} download className="btn-ghost btn-on-dark">
                  <Download size={16} />
                  Download CV
                </a>
                <div className="hidden items-center sm:flex">
                  {[
                    { href: profile.github, Icon: Github, label: "GitHub" },
                    { href: profile.linkedin, Icon: Linkedin, label: "LinkedIn" },
                    { href: `mailto:${profile.email}`, Icon: Mail, label: "Email" },
                  ].map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="grid size-11 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
              <dl className="mt-8 hidden max-w-lg grid-cols-3 border-t border-white/10 pt-6 sm:grid lg:mt-12">
                {heroStats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse border-l border-white/10 px-5 first:border-0 first:pl-0">
                    <dt className="mt-1 text-xs text-white/55 lg:text-[13px]">{s.label}</dt>
                    <dd className="text-3xl font-semibold tracking-[-0.03em] lg:text-4xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {layers.map((l, i) => (
              <article
                key={l.id}
                className={`[grid-area:1/1] transition-all duration-700 ease-out ${panel(i)}`}
                inert={active !== i}
                aria-hidden={active !== i}
              >
                <p className="mb-3 flex items-center gap-3 sm:mb-6">
                  <span className="font-mono text-[44px] font-light leading-none tracking-[-0.04em] sm:text-[64px]" style={{ color: l.color }}>
                    {pad(i + 1)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Layer</span>
                    <span className="text-sm font-semibold uppercase tracking-[0.14em]">{l.title}</span>
                  </span>
                </p>
                <h2 className="text-balance text-[1.95rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
                  {l.heading}
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/65 sm:mt-5 sm:text-lg">{l.description}</p>
                <ul className="mt-4 flex max-w-lg flex-wrap gap-1.5 sm:mt-7 sm:gap-2">
                  {l.chips.map((c) => (
                    <li key={c} className="chip chip-dark">
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 hidden items-center gap-2 text-sm text-white/55 sm:flex lg:mt-8">
                  <span className="h-px w-6" style={{ background: l.color }} />
                  Shipped in <span className="font-medium text-white">{l.shipped.join(" · ")}</span>
                </p>
              </article>
            ))}

            <div
              className={`[grid-area:1/1] transition-all duration-700 ease-out ${panel(layers.length)}`}
              inert={active !== layers.length}
              aria-hidden={active !== layers.length}
            >
              <p className="eyebrow !text-white/60">The whole stack</p>
              <h2 className="mt-5 text-balance text-[2.1rem] font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-[4rem]">
                Six layers.
                <br />
                <span className="text-gradient-brand">One engineer.</span>
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/65 sm:mt-6 sm:text-lg">
                Planned together, shipped together — from the first pixel to the last prompt, with nothing lost between
                frontend, backend and AI.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <a href="#contact" className="btn-primary group">
                  Start a project
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href="#about" className="btn-ghost btn-on-dark">
                  Keep scrolling
                  <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- layer rail ---------- */}
        <nav aria-label="Stack layers" className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-night/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-stretch px-5 sm:px-8">
            <button
              type="button"
              onClick={() => goTo(layers.length)}
              className="hidden shrink-0 items-center gap-3 pr-8 text-xs uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white lg:flex"
            >
              <span className="relative block h-8 w-px overflow-hidden bg-white/15">
                <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-green" />
              </span>
              Scroll
            </button>
            <ol className="no-scrollbar flex flex-1 gap-4 overflow-x-auto sm:gap-6">
              {layers.map((l, i) => (
                <li key={l.id} className="min-w-[92px] flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className="group block w-full py-3 text-left lg:py-4"
                    aria-current={active === i ? "step" : undefined}
                  >
                    <span className="block h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      <span
                        ref={(el) => (barRefs.current[i] = el)}
                        className="block h-full origin-left"
                        style={{ background: l.color, transform: "scaleX(0)" }}
                      />
                    </span>
                    <span
                      className={`mt-2.5 flex items-baseline gap-2 text-[12px] transition-colors sm:text-[13px] ${
                        active === i ? "font-semibold text-white" : "text-white/50 group-hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] text-white/40 sm:text-[11px]">{pad(i + 1)}</span>
                      <span className="truncate">{l.title}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>
    </section>
  );
}

/** Rendered only when WebGL2 is unavailable. */
function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="grid grid-cols-3 gap-3">
        {layers.map((l) => (
          <div key={l.id} className="grid size-24 place-items-center rounded-2xl border border-white/10 bg-white/5 text-center">
            <span className="size-4 rounded" style={{ background: l.color }} />
            <span className="px-2 text-[11px] text-white/70">{l.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
