"use client";

import { useEffect, useRef, useState } from "react";
import { createDeviceScene } from "@/lib/device-scene";

// Real project screenshots shown on the three devices. They rotate every few seconds.
const SCREENS = {
  laptop: ["/work/woodward.webp", "/work/cordial-health.webp", "/work/black-pearls.webp", "/work/ai-voice.webp"],
  tablet: ["/work/precision-grading.webp", "/work/ai-voice.webp", "/work/black-pearls.webp", "/work/cordial-health.webp"],
  phone: ["/projects/askmama.webp", "/projects/evalpro.webp", "/projects/storymii.webp", "/projects/mynikahnow.webp", "/projects/beastmode.webp"],
};

/** 3D laptop, tablet and phone on a glossy floor. A pre-rendered poster shows instantly and is the fallback. */
export default function DeviceShowcase() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const engine = createDeviceScene(canvas, { ...SCREENS, onReady: () => setLive(true) });
    if (!engine) return;
    const section = canvas.closest("section");
    const io = new IntersectionObserver(([e]) => engine.setVisible(e.isIntersecting));
    io.observe(canvas);
    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (e) => fine.matches && engine.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const r = section.getBoundingClientRect();
        engine.setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const fallback = setTimeout(() => setLive(true), 4000); // never leave the poster up for long
    return () => {
      clearTimeout(fallback);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      engine.destroy();
    };
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/devices-poster.webp"
        alt=""
        aria-hidden
        width={1400}
        height={962}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={ref}
        role="img"
        aria-label="3D laptop, tablet and phone showing live client projects: Woodward, Cordial Health, Precision Grading, Black Pearls and the Ask Mama AI mobile app."
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
