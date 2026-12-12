"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { apps } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const INTERVAL = 3200;

/** Which store a listing link points to, so each card can say so. */
const storeOf = (href) => (href.includes("apps.apple.com") ? "App Store" : href.includes("play.google.com") ? "Google Play" : "store");

export default function Apps() {
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const holdUntil = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const items = () => [...(trackRef.current?.children ?? [])];
  const atEnd = () => {
    const t = trackRef.current;
    return t.scrollLeft + t.clientWidth >= t.scrollWidth - 8;
  };

  /** scroll so card i sits at the start of the track (wraps around at both ends) */
  const goTo = useCallback((i) => {
    const track = trackRef.current;
    const list = items();
    if (!track || !list.length) return;
    const n = list.length;
    const next = ((i % n) + n) % n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: list[next].offsetLeft - list[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const step = useCallback(
    (dir, fromUser = false) => {
      if (fromUser) holdUntil.current = Date.now() + 5000; // give the visitor time before autoplay continues
      if (dir > 0 && atEnd()) goTo(0);
      else goTo(indexRef.current + dir);
    },
    [goTo]
  );

  // keep the counter in sync with the scroll position (manual swipes included)
  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const list = items();
      const left = track.scrollLeft;
      let best = 0, bestD = Infinity;
      list.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft - list[0].offsetLeft - left);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      const i = atEnd() ? list.length - 1 : best;
      indexRef.current = i;
      setIndex(i);
    };
    const onScroll = () => !frame && (frame = requestAnimationFrame(sync));
    const onUser = () => (holdUntil.current = Date.now() + 5000);
    sync();
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onUser, { passive: true });
    track.addEventListener("touchstart", onUser, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onUser);
      track.removeEventListener("touchstart", onUser);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // autoplay: runs while on screen; holds for a few seconds after manual input; pause/play via the button
  useEffect(() => {
    if (!playing) return;
    const track = trackRef.current;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(track);
    const id = setInterval(() => {
      if (visible && !document.hidden && Date.now() > holdUntil.current) step(1);
    }, INTERVAL);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [playing, step]);

  return (
    <section id="apps" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeader
          eyebrow="Mobile"
          title="AI-powered mobile apps, live on the App Store and Google Play."
          intro="Ten published iOS and Android apps, from AI assistants and story generators to HR, business and consumer apps."
          action={
            <div className="flex items-center gap-3">
              <span className="mr-1 text-sm tabular-nums text-muted" aria-live="polite">
                <span className="font-semibold text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(apps.length).padStart(2, "0")}
              </span>
              <button type="button" className="icon-btn" onClick={() => step(-1, true)} aria-label="Previous app">
                <ArrowLeft size={18} />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1, true)} aria-label="Next app">
                <ArrowRight size={18} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause autoplay" : "Play autoplay"}
                aria-pressed={!playing}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>
          }
        />
      </div>

      <ul
        ref={trackRef}
        className="track no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:mt-14"
        aria-label="Mobile apps"
      >
        {apps.map((a) => (
          <li key={a.title} className="w-[260px] shrink-0 snap-start sm:w-[280px]">
            <a href={a.href} target="_blank" rel="noopener noreferrer" className="card card-hover group relative flex h-full flex-col overflow-hidden">
              <div className="flex h-[360px] items-end justify-center bg-mist px-8 pt-8">
                <Image
                  src={a.image}
                  alt={`${a.title} app screenshot`}
                  width={a.w}
                  height={a.h}
                  sizes="220px"
                  className="h-[330px] w-auto rounded-t-[24px] border-[6px] border-b-0 border-ink object-cover object-top transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              </div>
              <div className="flex flex-1 items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold">{a.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{a.note}</p>
                </div>
                <span className="mt-0.5 shrink-0 text-xs font-medium text-faint">{a.platforms}</span>
              </div>
              <div className="border-t border-rule px-5 py-3.5">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  View on {storeOf(a.href) === "store" ? "the store" : storeOf(a.href)}
                  <ArrowUpRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
