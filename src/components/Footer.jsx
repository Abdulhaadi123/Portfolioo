import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { Logo } from "@/components/Header";

const socials = [
  { Icon: Github, href: profile.github, label: "GitHub" },
  { Icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { Icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-dark className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="bp-grid-dark absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1360px] px-5 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo dark />
            <p className="mt-5 max-w-sm leading-relaxed text-white/60">
              MERN Stack Developer &amp; AI Engineer building scalable web apps, mobile backends and production-level
              Generative AI systems.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-green hover:bg-green hover:text-ink"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Explore</h2>
            <ul className="mt-5 space-y-3">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/75 transition-colors hover:text-green">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-white/75">
              <li>
                <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-green">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="transition-colors hover:text-green">
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-green group-hover:bg-green group-hover:text-ink">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>

      {/* oversized wordmark, clipped by the page edge */}
      <p
        aria-hidden
        className="wordmark relative mx-auto -mb-[0.22em] mt-6 max-w-[1360px] select-none px-3 text-center text-[19.5vw] font-semibold leading-[0.8] tracking-[-0.06em] sm:px-6 xl:text-[17rem]"
      >
        Abdul Hadi
      </p>
    </footer>
  );
}
