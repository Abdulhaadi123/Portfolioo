"use client";

import { useEffect, useRef, useState } from "react";
import { createDeviceScene } from "@/lib/device-scene";

// Real project screenshots shown on the three devices. They rotate every few seconds.
const SCREENS = {
  // 16:10 captures that match the laptop and tablet screens exactly
  laptop: ["/work/woodward.webp", "/work/cordial-health.webp", "/work/black-pearls.webp"],
  tablet: ["/work/precision-grading.webp", "/work/ai-voice.webp", "/work/cordial-health.webp"],
  // store screenshots (about 9:19.5, the phone screen's shape)
  phone: ["/projects/askmama.webp", "/projects/evalpro.webp", "/projects/storymii.webp", "/projects/mynikahnow.webp", "/projects/employee-evaluation.png"],
};

/**
 * 3D laptop, tablet and phone on a glossy floor. `focus` turns the camera towards one device
 * (0 laptop, 1 tablet, 2 phone, -1 all). A pre-rendered poster shows instantly and is the fallback.
 */
export default function DeviceShowcase({ focus = -1 }) {
  const ref = useRef(null);
  const engineRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const engine = createDeviceScene(canvas, { ...SCREENS, onReady: () => setLive(true) });
    engineRef.current = engine;
    if (!engine) return;
    const io = new IntersectionObserver(([e]) => engine.setVisible(e.isIntersecting));
    io.observe(canvas);
    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (e) => fine.matches && engine.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    const fallback = setTimeout(() => setLive(true), 4000); // never leave the poster up for long
    return () => {
      clearTimeout(fallback);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setFocus(focus);
  }, [focus]);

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
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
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
