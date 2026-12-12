"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const current = (href) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // a navigation always closes the mobile menu
  useEffect(() => setOpen(false), [pathname]);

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
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_1px_0_var(--color-rule)]" : ""
      }`}
    >
      {/* The blur sits on its own layer: backdrop-filter on the header itself would make it the containing block
          for the fixed mobile menu below, collapsing the menu to zero height. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-white/95 backdrop-blur-md" />
      <nav aria-label="Primary" className="container-x flex h-[72px] items-center gap-10">
        <Link href="/" className="mr-auto flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[10px] bg-navy font-display text-[13px] font-bold text-white">
            AH
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-semibold tracking-[-0.02em]">Abdul Hadi</span>
            <span className="block text-[12px] text-muted">{profile.title}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current(l.href) ? "page" : undefined}
                className={`relative py-2 text-[15px] font-medium transition-colors hover:text-navy ${
                  current(l.href) ? "text-navy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-green" : "text-ink-2"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              aria-current={current("/contact") ? "page" : undefined}
              className={`relative py-2 text-[15px] font-medium transition-colors hover:text-navy ${
                current("/contact") ? "text-navy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-green" : "text-ink-2"
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>

        <Link href="/contact" className="btn hidden !h-11 sm:inline-flex">
          Start a project
        </Link>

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
        className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="container-x pt-4">
          {[{ label: "Home", href: "/" }, ...navLinks, { label: "Contact", href: "/contact" }].map((l) => (
            <li key={l.href} className="border-b border-rule">
              <Link
                href={l.href}
                aria-current={l.href === pathname || (l.href !== "/" && current(l.href)) ? "page" : undefined}
                className="block py-4 font-display text-2xl font-semibold tracking-[-0.02em] aria-[current=page]:text-navy"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-x flex flex-col gap-3 pb-10 pt-8">
          <Link href="/contact" className="btn">
            Start a project
          </Link>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            WhatsApp
          </a>
          <a href={`mailto:${profile.email}`} className="py-2 text-center text-[15px] text-muted">
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  );
}
