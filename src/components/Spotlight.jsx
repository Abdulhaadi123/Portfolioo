"use client";

import { useEffect } from "react";

/** One delegated listener feeds the cursor position to every `.spot` card (CSS draws the glow). */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let el = null;
    let frame = 0;
    let x = 0, y = 0;
    const paint = () => {
      frame = 0;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${x - r.left}px`);
      el.style.setProperty("--my", `${y - r.top}px`);
    };
    const onMove = (e) => {
      el = e.target instanceof Element ? e.target.closest(".spot") : null;
      x = e.clientX;
      y = e.clientY;
      if (el && !frame) frame = requestAnimationFrame(paint);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
