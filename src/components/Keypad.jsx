"use client";

import { useEffect, useRef, useState } from "react";
import { createKeypad } from "@/lib/keypad-engine";

/**
 * The 3D macropad. A pre-rendered poster shows instantly (and stays if WebGL is missing);
 * the live canvas fades in over it once it has drawn.
 */
export default function Keypad() {
  const canvasRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "system-ui";
    const engine = createKeypad(canvas, {
      fontFamily: `${family}, ui-sans-serif, system-ui, sans-serif`,
      onActivate: (id) => {
        if (id !== "enter") return;
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 700);
      },
    });
    if (!engine) return;
    const t = setTimeout(() => setLive(true), 120);
    const io = new IntersectionObserver(([e]) => engine.setVisible(e.isIntersecting));
    io.observe(canvas);
    return () => {
      clearTimeout(t);
      io.disconnect();
      engine.destroy();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/keypad-poster.webp"
        alt=""
        aria-hidden
        width={1200}
        height={900}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A small 3D mechanical keypad with keys labelled esc, A, H, AI, git and a green 'hire' key. Press A or H on your keyboard to see it react."
        className={`absolute inset-0 h-full w-full touch-pan-y transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
