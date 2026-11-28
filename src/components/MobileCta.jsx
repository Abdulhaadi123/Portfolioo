"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

/** Small-screen action bar: appears after the hero, hides while the contact section is on screen. */
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let pastHero = false, atContact = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      setShow(pastHero && !atContact);
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-2xl bg-white/95 p-2 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)] ring-1 ring-rule backdrop-blur transition-all duration-300 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a href="#contact" className="btn flex-1">
        Start a project
      </a>
      <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark !px-4" aria-label="WhatsApp">
        <MessageCircle size={18} />
      </a>
    </div>
  );
}
