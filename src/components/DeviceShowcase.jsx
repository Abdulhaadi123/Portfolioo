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

// Phones keep the pre-rendered poster. Software-rendered or mid-range phone GPUs spend seconds of main-thread time
// on the live WebGL scene, which delays every tap and scroll. Raise the limit to show the 3D scene on smaller screens.
const LIVE_3D_MIN_WIDTH = 768;

/**
 * 3D laptop, tablet and phone on a glossy floor. `focus` turns the camera towards one device
 * (0 laptop, 1 tablet, 2 phone, -1 all). A pre-rendered poster shows instantly and is the fallback; the live scene
 * starts only after the page has loaded and the browser is idle, so it never competes with the first paint.
 */
export default function DeviceShowcase({ focus = -1 }) {
  const ref = useRef(null);
  const engineRef = useRef(null);
  const focusRef = useRef(focus);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const saveData = navigator.connection?.saveData === true;
    if (saveData || window.innerWidth < LIVE_3D_MIN_WIDTH) return; // poster only

    let cancelled = false;
    let io, fallback, idleId, onMove;

    const boot = () => {
      if (cancelled) return;
      const engine = createDeviceScene(canvas, { ...SCREENS, onReady: () => setLive(true) });
      if (!engine) return; // no WebGL: the poster stays
      engineRef.current = engine;
      engine.setFocus(focusRef.current);
      io = new IntersectionObserver(([e]) => engine.setVisible(e.isIntersecting));
      io.observe(canvas);
      const fine = window.matchMedia("(pointer: fine)");
      onMove = (e) => fine.matches && engine.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
      window.addEventListener("pointermove", onMove, { passive: true });
      fallback = setTimeout(() => setLive(true), 4000); // never leave the poster up for long
    };

    const schedule = () => {
      idleId = "requestIdleCallback" in window ? requestIdleCallback(boot, { timeout: 2000 }) : setTimeout(boot, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId != null) ("cancelIdleCallback" in window ? cancelIdleCallback(idleId) : clearTimeout(idleId));
      clearTimeout(fallback);
      io?.disconnect();
      if (onMove) window.removeEventListener("pointermove", onMove);
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    focusRef.current = focus;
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
