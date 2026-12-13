"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { library } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web platforms" },
  { id: "mobile", label: "Mobile apps" },
];
const PAGE = 9;
const typeLabel = { web: "Web platform", mobile: "Mobile app" };

export default function Library() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState(null);
  const dialogRef = useRef(null);

  const items = useMemo(() => (filter === "all" ? library : library.filter((p) => p.type === filter)), [filter]);
  const visible = expanded ? items : items.slice(0, PAGE);
  const counts = useMemo(
    () => ({ all: library.length, web: library.filter((p) => p.type === "web").length, mobile: library.filter((p) => p.type === "mobile").length }),
    []
  );

  const index = items.findIndex((p) => p.id === openId);
  const current = index >= 0 ? items[index] : null;

  // open / close the native dialog in step with state
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (current && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!current && d.open) d.close();
  }, [current]);

  useEffect(() => {
    const d = dialogRef.current;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setOpenId(null);
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!current) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const step = (dir) => {
    if (index < 0) return;
    setOpenId(items[(index + dir + items.length) % items.length].id);
  };

  const pick = (id) => {
    setFilter(id);
    setExpanded(false);
  };

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Project library"
          title="More products we've built."
          intro="AI platforms and mobile apps for clients in healthcare, finance, travel, education and more. Most are private client products, so they appear here without public links."
        />

        <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => pick(f.id)}
              aria-pressed={filter === f.id}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                filter === f.id ? "bg-navy text-white" : "bg-mist text-ink-2 hover:bg-mist-2"
              }`}
            >
              {f.label}
              <span className={`text-xs ${filter === f.id ? "text-white/60" : "text-faint"}`}>{counts[f.id]}</span>
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setOpenId(p.id)}
                className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left"
                aria-haspopup="dialog"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-mist">
                  <Image
                    src={p.image}
                    alt=""
                    width={p.w}
                    height={p.h}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink-2 shadow-sm">
                    {typeLabel[p.type]}
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[13px] font-medium text-green-ink">{p.industry}</span>
                  <span className="mt-1.5 font-display text-xl font-semibold tracking-[-0.015em]">{p.title}</span>
                  <span className="mt-2 line-clamp-2 leading-relaxed text-muted">{p.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy">
                    View details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {items.length > PAGE && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setExpanded((e) => !e)} className="btn btn-outline">
              {expanded ? "Show fewer projects" : `Show all ${items.length} projects`}
            </button>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-title"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="m-auto max-h-[92svh] w-[min(980px,calc(100vw-24px))] overflow-hidden rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-night/70 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="flex max-h-[92svh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3 sm:px-7">
              <span className="text-sm text-muted tabular-nums">
                {index + 1} / {items.length}
              </span>
              <div className="flex items-center gap-2">
                <button type="button" className="icon-btn !size-10" onClick={() => step(-1)} aria-label="Previous project">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className="icon-btn !size-10" onClick={() => step(1)} aria-label="Next project">
                  <ChevronRight size={18} />
                </button>
                <button type="button" className="icon-btn !size-10" onClick={() => dialogRef.current.close()} aria-label="Close" autoFocus>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto">
              <div className="bg-mist p-3 sm:p-5">
                <Image
                  key={current.id}
                  src={current.image}
                  alt={`${current.title} screenshot`}
                  width={current.w}
                  height={current.h}
                  sizes="(min-width: 1000px) 940px, 100vw"
                  className="mx-auto max-h-[52svh] w-auto rounded-xl object-contain"
                />
              </div>
              <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-5">
                <div className="md:col-span-2">
                  <p className="text-[13px] font-medium text-green-ink">{current.industry}</p>
                  <h3 id="project-title" className="mt-1.5 text-3xl font-semibold tracking-[-0.025em]">
                    {current.title}
                  </h3>
                  <span className="chip mt-4">{typeLabel[current.type]}</span>
                </div>
                <div className="md:col-span-3">
                  <p className="text-lg leading-relaxed text-ink-2">{current.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 leading-relaxed text-ink-2">
                        <Check size={17} strokeWidth={2.4} className="mt-1 shrink-0 text-green-2" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-col gap-3 rounded-2xl bg-mist p-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-medium">Need something similar?</p>
                    <Link href="/contact" onClick={() => dialogRef.current?.close()} className="btn shrink-0">
                      Start a project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
