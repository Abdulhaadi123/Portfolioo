"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { apps } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

const INTERVAL = 3200;

export default function Apps() {
  const trackRef = useRef(null);
  const paused = useRef(false);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const step = useCallback((dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    const w = card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    const atStart = track.scrollLeft <= 8;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: dir * w, behavior: "smooth" });
  }, []);

  // position + button state
  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const items = [...track.children];
      const left = track.scrollLeft;
      let best = 0, bestD = Infinity;
      items.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft - items[0].offsetLeft - left);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      const end = left + track.clientWidth >= track.scrollWidth - 8;
      setIndex(end ? items.length - 1 : best);
      setEdges({ start: left <= 8, end });
    };
    const onScroll = () => !frame && (frame = requestAnimationFrame(sync));
    sync();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // autoplay: only on screen, pauses on hover / focus / touch, off for reduced motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const track = trackRef.current;
    let visible = false;
    let resumeAt = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(track);
    const pause = () => (paused.current = true);
    const resume = () => (paused.current = false);
    const nudge = () => (resumeAt = Date.now() + 6000); // user scrolled by hand: wait before continuing
    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", resume);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", resume);
    track.addEventListener("touchstart", nudge, { passive: true });
    track.addEventListener("wheel", nudge, { passive: true });
    const id = setInterval(() => {
      if (visible && !paused.current && !document.hidden && Date.now() > resumeAt) step(1);
    }, INTERVAL);
    return () => {
      clearInterval(id);
      io.disconnect();
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", resume);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", resume);
      track.removeEventListener("touchstart", nudge);
      track.removeEventListener("wheel", nudge);
    };
  }, [step]);

  return (
    <section id="apps" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeader
          eyebrow="Mobile"
          title="Ten mobile apps live on the App Store and Google Play."
          intro="Consumer, HR and business applications, including products built for the UAE market."
          action={
            <div className="flex items-center gap-4">
              <span className="text-sm tabular-nums text-muted" aria-live="polite">
                <span className="font-semibold text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(apps.length).padStart(2, "0")}
              </span>
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous app">
                <ArrowLeft size={18} />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next app">
                <ArrowRight size={18} />
              </button>
            </div>
          }
        />
      </div>

      <ul
        ref={trackRef}
        className="track no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:mt-14"
        aria-label="Mobile apps"
        data-edges={`${edges.start}-${edges.end}`}
      >
        {apps.map((a) => (
          <li key={a.title} className="w-[260px] shrink-0 snap-start sm:w-[280px]">
            <a href={a.href} target="_blank" rel="noopener noreferrer" className="card card-hover group block overflow-hidden">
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
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold">{a.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{a.note}</p>
                </div>
                <span className="mt-0.5 shrink-0 text-xs font-medium text-faint">{a.platforms}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
