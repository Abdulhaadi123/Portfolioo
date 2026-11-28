"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import LocalTime from "@/components/LocalTime";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-rule bg-paper/92 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:px-10">
        <a href="#top" className="mr-auto flex items-baseline gap-3 leading-none">
          <span className="font-display text-[19px] font-bold tracking-[-0.03em]">Abdul Hadi</span>
          <span className="hidden text-[13px] text-muted md:inline">{profile.title}</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[15px] text-ink-2 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="meta hidden text-muted xl:inline">
          Multan <LocalTime /> PKT
        </span>

        <a href="#contact" className="btn hidden !h-10 !px-4 text-[15px] sm:inline-flex">
          Start a project
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          className="meta -mr-2 p-2 text-ink lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <div
        id="menu"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-16 bg-paper transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="px-5 pt-6 sm:px-8">
          {[...navLinks, { label: "Contact", href: "#contact" }].map((l, i) => (
            <li key={l.href} className="border-b border-rule">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 font-display text-4xl font-semibold tracking-[-0.03em]"
              >
                {l.label}
                <span className="meta text-faint">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 px-5 pt-8 sm:px-8">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn justify-between">
            WhatsApp me <span aria-hidden>↗</span>
          </a>
          <a href={`mailto:${profile.email}`} className="link self-start text-lg">
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  );
}
