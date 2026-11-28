"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export function Logo({ dark = false }) {
  // `dark` = rendered on a dark background
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-[10px] bg-navy">
        <span className="absolute bottom-0 left-0 h-1.5 w-full bg-green transition-all duration-500 group-hover:h-full" />
        <span className="relative text-[13px] font-bold tracking-tight text-white">AH</span>
      </span>
      <span className={`text-[17px] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
        Abdul Hadi
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setScrolled((s) => (s === y > 8 ? s : y > 8));
      // go "dark" whenever a dark section sits under the bar
      let dark = false;
      for (const el of document.querySelectorAll("[data-dark]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 34 && r.bottom >= 34) {
          dark = true;
          break;
        }
      }
      setOnDark((d) => (d === dark ? d : dark));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = onDark && !open;

  return (
    <header
      data-theme={dark ? "dark" : "light"}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-300 ${
        dark
          ? `text-white ${scrolled ? "border-white/10 bg-night/60 backdrop-blur-xl" : "border-transparent"}`
          : "border-line bg-white/90 text-ink backdrop-blur-xl"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <Logo dark={dark} />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-4 py-2 text-[15px] transition-colors after:absolute after:inset-x-4 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  dark ? "text-white/70 hover:text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={profile.cv} download className={`btn-ghost !h-10 !px-4 !text-sm ${dark ? "btn-on-dark" : ""}`}>
            CV
          </a>
          <a href="#contact" className="btn-primary !h-10 !px-5 !text-sm">
            Hire me
          </a>
        </div>

        <button
          type="button"
          className={`grid size-10 place-items-center rounded-full border lg:hidden ${
            dark ? "border-white/20 bg-white/5 text-white" : "border-line bg-white text-ink"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* scroll progress — green rule under the bar, like the reference */}
      <span
        ref={barRef}
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-green"
        style={{ transform: "scaleX(0)" }}
      />

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-white transition-[max-height] duration-500 ease-out lg:hidden ${
          open ? "max-h-[420px]" : "max-h-0 border-transparent"
        }`}
        inert={!open}
      >
        <ul className="px-5 py-3">
          {navLinks.map((l, i) => (
            <li key={l.href} className="border-b border-line last:border-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 text-lg font-medium text-ink"
              >
                {l.label}
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex gap-3 px-5 pb-5">
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary flex-1">
            Hire me
          </a>
          <a href={profile.cv} download className="btn-ghost flex-1">
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
