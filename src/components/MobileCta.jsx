"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

/** Small-screen action bar: appears after the hero, hides while the contact section is on screen. */
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let pastHero = false, atContact = false;
    const sync = () => setShow(pastHero && !atContact);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      sync();
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 transition-all duration-300 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a href="#contact" className="btn flex-1 justify-center shadow-lg shadow-ink/20">
        Start a project
      </a>
      <a
        href={profile.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-dark justify-center !px-5 shadow-lg shadow-ink/20"
      >
        WhatsApp
      </a>
    </div>
  );
}
