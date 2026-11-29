"use client";

import { useEffect, useRef, useState } from "react";
import { stackLayers } from "@/data/portfolio";
import { createStackModel } from "@/lib/stack-model";

/** Hero presentation of the product-stack model on a dark background: slowly turning, follows the pointer. */
export default function ModelCanvas() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const engine = createStackModel(canvas, { layers: stackLayers, mode: "hero", theme: "dark" });
    if (!engine) return;
    const t = setTimeout(() => setLive(true), 150);
    const io = new IntersectionObserver(([e]) => engine.setVisible(e.isIntersecting));
    io.observe(canvas);
    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (e) => fine.matches && engine.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      clearTimeout(t);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      engine.destroy();
    };
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/stack-poster.webp"
        alt=""
        aria-hidden
        width={1200}
        height={1100}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={ref}
        role="img"
        aria-label="3D model of a product built in six layers: interface, API, AI, real-time, data and cloud."
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
