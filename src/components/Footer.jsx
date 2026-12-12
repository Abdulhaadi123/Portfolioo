import Link from "next/link";
import { navLinks, profile, services } from "@/data/portfolio";
import LocalTime from "@/components/LocalTime";

export default function Footer() {
  const year = new Date().getFullYear();
  const company = [...navLinks, { label: "Contact", href: "/contact" }, { label: "Privacy", href: "/privacy" }];
  const link = "text-white/75 transition-colors hover:text-white";
  return (
    <footer className="bg-night pb-24 text-white lg:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] bg-green font-display text-[13px] font-bold text-ink">AH</span>
            <span className="font-display text-lg font-semibold tracking-[-0.02em]">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed text-white/60">
            {profile.title} building web apps, mobile apps, APIs and AI features for startups, agencies and growing businesses.
          </p>
          <p className="mt-4 text-sm text-white/60">
            {profile.location} · Local time <LocalTime /> PKT
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">Services</p>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.key}>
                <Link href={`/services/${s.key}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">Company</p>
          <ul className="mt-4 space-y-2.5">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">Contact</p>
          <ul className="mt-4 space-y-2.5">
            <li><a href={`mailto:${profile.email}`} className={`break-all ${link}`}>{profile.email}</a></li>
            <li><a href={profile.phoneHref} className={link}>{profile.phone}</a></li>
            <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p>{profile.domain}</p>
        </div>
      </div>
    </footer>
  );
}
