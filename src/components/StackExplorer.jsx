"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { stackLayers } from "@/data/portfolio";
import { createStackModel } from "@/lib/stack-model";

const LABEL_W = 140;
const DURATION = 5000; // ms per layer while autoplaying
const pad = (n) => String(n).padStart(2, "0");

/**
 * Interactive exploded model of the six layers of a product. Previous / next arrows, a numbered list
 * and autoplay all drive the same `active` index; the 3D model lifts and colours the active layer and
 * numbered callouts with leader lines follow the model on wide screens.
 */
export default function StackExplorer() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const labelRefs = useRef([]);
  const pathRefs = useRef([]);
  const dotRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const N = stackLayers.length;

  const go = useCallback((i) => setActive(((i % N) + N) % N), [N]);

  // 3D engine
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const place = (anchors, w, h) => {
      if (!wide.matches) return;
      const lx = w - LABEL_W;
      const order = anchors.map((a, i) => ({ i, y: a.y })).sort((a, b) => a.y - b.y);
      for (let k = 1; k < order.length; k++) if (order[k].y < order[k - 1].y + 34) order[k].y = order[k - 1].y + 34;
      const over = order[order.length - 1].y - (h - 16);
      if (over > 0) order.forEach((o) => (o.y -= over));
      for (const { i, y } of order) {
        const a = anchors[i];
        labelRefs.current[i]?.style.setProperty("transform", `translate3d(${lx}px, ${y - 13}px, 0)`);
        pathRefs.current[i]?.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${(lx - 36).toFixed(1)} ${y.toFixed(1)} L${(lx - 8).toFixed(1)} ${y.toFixed(1)}`);
        dotRefs.current[i]?.setAttribute("cx", a.x.toFixed(1));
        dotRefs.current[i]?.setAttribute("cy", a.y.toFixed(1));
      }
    };
    const engine = createStackModel(canvasRef.current, {
      layers: stackLayers,
      mode: "explorer",
      labelRoom: () => (wide.matches ? 0.22 : 0),
      onFrame: place,
    });
    engineRef.current = engine;
    if (!engine) setWebgl(false);

    const io = new IntersectionObserver(([e]) => {
      engine?.setVisible(e.isIntersecting);
      setOnScreen(e.isIntersecting);
    });
    io.observe(sectionRef.current);
    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (e) => fine.matches && engine?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      engine?.destroy();
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setActive(active);
  }, [active]);

  // autoplay (restarts whenever the active layer changes, so manual picks get a full turn)
  const running = playing && onScreen;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(active + 1), DURATION);
    return () => clearTimeout(id);
  }, [running, active, go]);

  const onKey = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  const layer = stackLayers[active];

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-label="Expertise"
      className="section relative overflow-hidden bg-mist"
    >
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">Expertise</p>
            <h2 className="h2 mt-4">Six layers. One accountable developer.</h2>
          </div>
          <p className="lead max-w-md lg:col-span-5 lg:justify-self-end lg:text-right">
            Every product is planned as one system, so the interface, the API, the AI and the data fit together from
            day one.
          </p>
        </div>

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* ---------- layer list + controls ---------- */}
        <div className="order-2 flex flex-col lg:order-1 lg:col-span-4">
          <div role="tablist" aria-label="Product layers" onKeyDown={onKey} className="space-y-1.5">
            {stackLayers.map((l, i) => {
              const on = i === active;
              return (
                <div
                  key={l.kind}
                  className={`overflow-hidden rounded-2xl transition-[background-color,box-shadow] duration-300 ${
                    on ? "bg-white shadow-[inset_0_0_0_1px_var(--color-rule),var(--shadow-soft)]" : "hover:bg-white/60"
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`layer-tab-${i}`}
                    aria-selected={on}
                    aria-controls="layer-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => go(i)}
                    className="flex w-full items-center gap-3.5 px-4 py-3 text-left"
                  >
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-bold transition-colors"
                      style={on ? { background: l.color, color: "#fff" } : { background: "var(--color-mist-2)", color: "var(--color-muted)" }}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className={`flex-1 text-[17px] font-semibold ${on ? "text-ink" : "text-ink-2"}`}>{l.title}</span>
                  </button>
                  {on && (
                    <div id="layer-panel" role="tabpanel" aria-labelledby={`layer-tab-${i}`} className="px-4 pb-4 pl-[3.6rem]">
                      <p className="leading-relaxed text-ink-2">{l.text}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {l.tools.map((t) => (
                          <li key={t} className="chip !h-7 !text-xs">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-4 block h-[3px] overflow-hidden rounded-full bg-mist-2">
                        <span
                          key={`${active}-${running}`}
                          className="block h-full origin-left rounded-full"
                          style={{
                            background: l.color,
                            animation: running ? `layer-progress ${DURATION}ms linear forwards` : "none",
                            transform: running ? undefined : "scaleX(0)",
                          }}
                        />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-3 lg:mt-auto lg:pt-6">
            <button type="button" className="icon-btn" onClick={() => go(active - 1)} aria-label="Previous layer">
              <ChevronLeft size={19} />
            </button>
            <button type="button" className="icon-btn" onClick={() => go(active + 1)} aria-label="Next layer">
              <ChevronRight size={19} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
              aria-pressed={!playing}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <span className="ml-2 text-sm tabular-nums text-muted" aria-live="polite">
              <span className="font-semibold text-ink">{pad(active + 1)}</span> / {pad(N)} · {layer.title}
            </span>
          </div>
        </div>

        {/* ---------- model ---------- */}
        <div className="studio relative order-1 aspect-[5/4] overflow-hidden rounded-[28px] shadow-[inset_0_0_0_1px_var(--color-rule)] lg:order-2 lg:col-span-8 lg:aspect-auto lg:min-h-[600px]">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Exploded 3D model of a product in six layers. Highlighted: ${layer.title}.`}
            className="absolute inset-0 h-full w-full"
          />
          {!webgl && (
            <div className="absolute inset-0 grid place-items-center">
              <ol className="w-full max-w-sm space-y-2">
                {stackLayers.map((l, i) => (
                  <li key={l.kind} className={`card flex items-center gap-3 px-4 py-3 text-sm font-medium ${i === active ? "ring-2 ring-green" : ""}`}>
                    <span className="size-2.5 rounded-full" style={{ background: l.color }} />
                    {l.title}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {webgl && (
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
                {stackLayers.map((l, i) => (
                  <g key={l.kind} className="transition-opacity duration-500" style={{ opacity: i === active ? 1 : 0.35 }}>
                    <path ref={(el) => (pathRefs.current[i] = el)} fill="none" stroke={i === active ? l.color : "#8a929a"} strokeWidth="1" />
                    <circle ref={(el) => (dotRefs.current[i] = el)} r="3.5" fill="#fff" stroke={i === active ? l.color : "#8a929a"} strokeWidth="1.5" />
                  </g>
                ))}
              </svg>
              {stackLayers.map((l, i) => (
                <button
                  key={l.kind}
                  type="button"
                  tabIndex={-1}
                  ref={(el) => (labelRefs.current[i] = el)}
                  onClick={() => go(i)}
                  className={`pointer-events-auto absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] will-change-transform transition-colors duration-300 ${
                    i === active ? "bg-white font-semibold text-ink shadow-[var(--shadow-soft)]" : "text-muted hover:text-ink"
                  }`}
                  style={{ width: "max-content", maxWidth: LABEL_W }}
                >
                  <span className="text-[10px] font-bold" style={{ color: i === active ? l.color : undefined }}>
                    {pad(i + 1)}
                  </span>
                  {l.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
