"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

/** `base` is "/" on inner pages so section links lead back to the home page. */
export default function Header({ base = "" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_1px_0_var(--color-rule)]" : ""
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[72px] items-center gap-10">
        <a href={base || "#top"} className="mr-auto flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-navy font-display text-[13px] font-bold text-white">
            AH
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-semibold tracking-[-0.02em]">Abdul Hadi</span>
            <span className="block text-[12px] text-muted">{profile.title}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={base + l.href} className="text-[15px] font-medium text-ink-2 transition-colors hover:text-navy">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn hidden !h-11 sm:inline-flex">
          Start a project
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="icon-btn lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        id="menu"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-[72px] bg-white transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="container-x pt-4">
          {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
            <li key={l.href} className="border-b border-rule">
              <a href={l.href === "#contact" ? l.href : base + l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-semibold tracking-[-0.02em]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x flex flex-col gap-3 pt-8">
          <a href="#contact" onClick={() => setOpen(false)} className="btn">
            Start a project
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
