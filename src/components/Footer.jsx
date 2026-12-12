import { navLinks, profile } from "@/data/portfolio";
import LocalTime from "@/components/LocalTime";

export default function Footer({ base = "" }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night pb-24 text-white lg:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] bg-green font-display text-[13px] font-bold text-ink">AH</span>
            <span className="font-display text-lg font-semibold tracking-[-0.02em]">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-white/60">
            {profile.title} building web apps, APIs and AI features for startups and agencies.
          </p>
          <p className="mt-4 text-sm text-white/60">
            {profile.location} · Local time <LocalTime /> PKT
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">Navigate</p>
          <ul className="mt-4 space-y-2.5">
            {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
              <li key={l.href}>
                <a href={l.href === "#contact" ? l.href : base + l.href} className="text-white/75 transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">Contact</p>
          <ul className="mt-4 space-y-2.5">
            <li><a href={`mailto:${profile.email}`} className="break-all text-white/75 hover:text-white">{profile.email}</a></li>
            <li><a href={profile.phoneHref} className="text-white/75 hover:text-white">{profile.phone}</a></li>
            <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">WhatsApp</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <a href="#top" className="hover:text-white">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
