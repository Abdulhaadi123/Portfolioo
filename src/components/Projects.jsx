"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { layers, projects } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const colorOf = Object.fromEntries(layers.map((l) => [l.id, l.color]));
const host = (url) => new URL(url).hostname.replace(/^www\./, "");
const pad = (n) => String(n).padStart(2, "0");

export default function Projects() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    let ticking = false;
    const update = () => {
      ticking = false;
      const cards = [...track.children];
      const left = track.scrollLeft;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - track.offsetLeft - left);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      const atEnd = left + track.clientWidth >= track.scrollWidth - 4;
      setIndex(atEnd ? cards.length - 1 : best);
      setEdges({ start: left <= 4, end: atEnd });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (dir) => {
    const track = trackRef.current;
    const card = track.children[0];
    const step = card ? card.getBoundingClientRect().width + 20 : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="overflow-hidden bg-surface-alt py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          label="Selected projects"
          title="Products in production."
          subtitle="Web platforms, AI systems and APIs shipped for real clients — each one live or open source."
          aside={
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-muted" aria-live="polite">
                <span className="text-ink">{pad(index + 1)}</span> / {pad(projects.length)}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} disabled={edges.start} className="carousel-btn" aria-label="Previous project">
                  <ArrowLeft size={18} />
                </button>
                <button type="button" onClick={() => go(1)} disabled={edges.end} className="carousel-btn" aria-label="Next project">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          }
        />
      </div>

      <ul
        ref={trackRef}
        className="track-pad no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6"
        aria-label="Projects"
      >
        {projects.map((p, i) => {
          const color = colorOf[p.layer] || "#73c94a";
          const isGithub = p.link.includes("github.com");
          return (
            <li key={p.title} className="w-[86vw] max-w-[440px] shrink-0 snap-start sm:w-[420px]">
              <article className="card card-hover spot group flex h-full flex-col overflow-hidden">
                {/* visual */}
                <div className="relative h-52 overflow-hidden bg-navy">
                  <div aria-hidden className="bp-grid-dark absolute inset-0" />
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-16 size-56 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                    style={{ background: color }}
                  />
                  <div className="absolute inset-x-6 bottom-0 top-8 rounded-t-xl border border-b-0 border-white/15 bg-white/[0.06] backdrop-blur-sm transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="ml-3 truncate font-mono text-[11px] text-white/70">{host(p.link)}</span>
                    </div>
                    <div className="space-y-2.5 p-4" aria-hidden>
                      <span className="block h-2.5 w-2/3 rounded-full" style={{ background: color }} />
                      <span className="block h-2 w-full rounded-full bg-white/15" />
                      <span className="block h-2 w-5/6 rounded-full bg-white/15" />
                      <div className="flex gap-2 pt-2">
                        <span className="h-10 flex-1 rounded-md bg-white/10" />
                        <span className="h-10 flex-1 rounded-md bg-white/10" />
                        <span className="h-10 flex-1 rounded-md" style={{ background: `${color}55` }} />
                      </div>
                    </div>
                  </div>
                  <span className="absolute left-6 top-3 font-mono text-[11px] text-white/60">{pad(i + 1)}</span>
                </div>

                {/* copy */}
                <div className="flex flex-1 flex-col p-7">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    <span className="size-2 rounded-sm" style={{ background: color }} />
                    {p.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">{p.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <li key={t} className="rounded-full bg-surface-alt px-2.5 py-1 text-xs font-medium text-ink-soft">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 self-start border-b border-ink pb-0.5 text-sm font-semibold text-ink transition-colors hover:border-green-deep hover:text-green-deep"
                  >
                    {isGithub ? <Github size={15} /> : null}
                    {isGithub ? "View on GitHub" : "Visit live site"}
                    <ArrowUpRight size={15} />
                    <span className="sr-only"> — {p.title}</span>
                  </a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
