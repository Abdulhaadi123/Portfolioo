"use client";

import { useEffect, useRef, useState } from "react";
import { stackLayers } from "@/data/portfolio";
import { STORY, createStackModel } from "@/lib/stack-model";

const LABEL_W = 150;
const pad = (n) => String(n).padStart(2, "0");

/**
 * Sticky, scroll-driven section: the product-stack model opens up layer by layer while the copy on the left
 * explains each one. Numbered callouts with leader lines track the model on wide screens.
 */
export default function StackStory() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const labelRefs = useRef([]);
  const pathRefs = useRef([]);
  const dotRefs = useRef([]);
  const barRefs = useRef([]);
  const [active, setActive] = useState(-1);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const wide = window.matchMedia("(min-width: 1024px)");

    const place = (anchors, w, h) => {
      if (!wide.matches) return;
      const lx = w - LABEL_W;
      const order = anchors.map((a, i) => ({ i, y: a.y })).sort((a, b) => a.y - b.y);
      for (let k = 1; k < order.length; k++) if (order[k].y < order[k - 1].y + 36) order[k].y = order[k - 1].y + 36;
      const over = order[order.length - 1].y - (h - 20);
      if (over > 0) order.forEach((o) => (o.y -= over));
      for (const { i, y } of order) {
        const a = anchors[i];
        labelRefs.current[i]?.style.setProperty("transform", `translate3d(${lx}px, ${y - 12}px, 0)`);
        pathRefs.current[i]?.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${(lx - 40).toFixed(1)} ${y.toFixed(1)} L${(lx - 8).toFixed(1)} ${y.toFixed(1)}`);
        dotRefs.current[i]?.setAttribute("cx", a.x.toFixed(1));
        dotRefs.current[i]?.setAttribute("cy", a.y.toFixed(1));
      }
    };

    const engine = createStackModel(canvasRef.current, {
      layers: stackLayers,
      mode: "scroll",
      labelRoom: () => (wide.matches ? 0.24 : 0),
      onFrame: place,
    });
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
      const idx = STORY.active(p);
      setActive((prev) => (prev === idx ? prev : idx));
      barRefs.current.forEach((el, i) => el && (el.style.transform = `scaleX(${STORY.fill(p, i)})`));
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
    const io = new IntersectionObserver(([e]) => engine?.setVisible(e.isIntersecting));
    io.observe(section);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      engine?.destroy();
    };
  }, []);

  const goTo = (i) => {
    const s = sectionRef.current;
    window.scrollTo({ top: s.offsetTop + (s.offsetHeight - window.innerHeight) * STORY.focus(i), behavior: "smooth" });
  };

  const current = active >= 0 && active < stackLayers.length ? stackLayers[active] : null;

  return (
    <section ref={sectionRef} id="stack" aria-label="Expertise" className="relative h-[420svh] bg-mist">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[72px]">
        <div className="container-x grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-4 py-6 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:py-10">
          {/* copy */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
            <p className="eyebrow">Expertise</p>
            <h2 className="h2 mt-4">Six layers. One accountable developer.</h2>
            <p className="lead mt-4 hidden max-w-md sm:block">
              Every product I build is planned as one system, so the interface, the API, the AI and the data all fit
              together from day one.
            </p>

            <div className="relative mt-6 min-h-[150px] sm:mt-8 sm:min-h-[180px]">
              {stackLayers.map((l, i) => (
                <div
                  key={l.kind}
                  aria-hidden={active !== i}
                  className={`absolute inset-0 transition-all duration-500 ${
                    active === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <p className="flex items-center gap-3 text-sm font-semibold">
                    <span className="grid size-7 place-items-center rounded-full text-[12px] text-white" style={{ background: l.color }}>
                      {pad(i + 1)}
                    </span>
                    <span className="text-lg">{l.title}</span>
                  </p>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-2">{l.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {l.tools.map((t) => (
                      <li key={t} className="chip !bg-white shadow-[inset_0_0_0_1px_var(--color-rule)]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p
                className={`absolute inset-0 max-w-md leading-relaxed text-muted transition-opacity duration-500 ${
                  current ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
              >
                {active < 0 ? "Scroll to take the model apart, one layer at a time." : "All six layers, working together as one product."}
              </p>
            </div>
          </div>

          {/* model */}
          <div className="relative order-1 min-h-0 lg:order-2 lg:col-span-7">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="Exploded 3D model of a product in six layers: interface, API, AI, real-time, data and cloud."
              className="absolute inset-0 h-full w-full"
            />
            {!webgl && (
              <div className="absolute inset-0 grid place-items-center">
                <ol className="w-full max-w-sm space-y-2">
                  {stackLayers.map((l) => (
                    <li key={l.kind} className="card flex items-center gap-3 px-4 py-3 text-sm font-medium">
                      <span className="size-2.5 rounded-full" style={{ background: l.color }} />
                      {l.title}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {webgl && (
              <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
                <svg className="absolute inset-0 h-full w-full overflow-visible">
                  {stackLayers.map((l, i) => (
                    <g key={l.kind} className="transition-opacity duration-500" style={{ opacity: active === i || active >= stackLayers.length ? 1 : 0.35 }}>
                      <path ref={(el) => (pathRefs.current[i] = el)} fill="none" stroke={l.color} strokeWidth="1" />
                      <circle ref={(el) => (dotRefs.current[i] = el)} r="3.5" fill="#fff" stroke={l.color} strokeWidth="1.5" />
                    </g>
                  ))}
                </svg>
                {stackLayers.map((l, i) => (
                  <div
                    key={l.kind}
                    ref={(el) => (labelRefs.current[i] = el)}
                    className="absolute left-0 top-0 flex items-baseline gap-2 whitespace-nowrap will-change-transform"
                    style={{ width: LABEL_W }}
                  >
                    <span className="text-[11px] font-semibold text-faint">{pad(i + 1)}</span>
                    <span
                      className={`text-[15px] transition-colors duration-300 ${active === i ? "font-semibold" : "text-ink-2"}`}
                      style={active === i ? { color: l.color } : undefined}
                    >
                      {l.title}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* progress rail */}
        <div className="hidden border-t border-rule bg-mist/90 sm:block">
          <ol className="container-x no-scrollbar flex gap-4 overflow-x-auto sm:gap-6">
            {stackLayers.map((l, i) => (
              <li key={l.kind} className="min-w-[88px] flex-1">
                <button type="button" onClick={() => goTo(i)} className="group block w-full py-3.5 text-left" aria-current={active === i ? "step" : undefined}>
                  <span className="block h-[2px] w-full overflow-hidden rounded-full bg-rule-2">
                    <span ref={(el) => (barRefs.current[i] = el)} className="block h-full origin-left" style={{ background: l.color, transform: "scaleX(0)" }} />
                  </span>
                  <span className={`mt-2 block text-[13px] transition-colors ${active === i ? "font-semibold text-ink" : "text-muted group-hover:text-ink"}`}>
                    {l.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
