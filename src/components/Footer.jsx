import { navLinks, profile } from "@/data/portfolio";
import LocalTime from "@/components/LocalTime";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-16 sm:px-8 lg:px-10 lg:pb-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{profile.name}</p>
            <p className="mt-2 text-white/60">{profile.title} · {profile.location}</p>
            <p className="meta mt-6 text-white/50">
              It&apos;s <LocalTime /> here right now
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="space-y-2">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/75 transition-colors hover:text-green">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2 md:col-span-4">
            <li><a href={`mailto:${profile.email}`} className="break-all text-white/75 hover:text-green">{profile.email}</a></li>
            <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-green">WhatsApp</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-green">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-green">GitHub</a></li>
          </ul>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <p>© {year} {profile.name}</p>
          <p>Designed and built by me, with Next.js and a little WebGL.</p>
          <a href="#top" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
