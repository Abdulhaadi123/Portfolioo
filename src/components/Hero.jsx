import { profile, proof } from "@/data/portfolio";
import Keypad from "@/components/Keypad";

const lines = ["I build web apps", "and AI features for", "startups that need"];

export default function Hero() {
  return (
    <section id="top" className="relative pt-16">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[max(640px,calc(100svh_-_150px))] lg:grid-cols-12">
        {/* ---------------- copy ---------------- */}
        <div className="flex flex-col px-5 pb-10 pt-10 sm:px-8 lg:col-span-7 lg:px-10 lg:pb-12 lg:pt-14">
          <div className="meta fade-in flex flex-wrap gap-x-8 gap-y-2 text-muted">
            <span>Independent developer</span>
            <span>{profile.location}</span>
            <span className="flex items-center gap-2 text-ink">
              <span className="size-2 rounded-full bg-green" />
              Taking new projects
            </span>
          </div>

          <h1 className="mt-10 font-display text-[clamp(2.6rem,6.4vw,6.2rem)] font-semibold leading-[0.94] tracking-[-0.045em] lg:mt-auto">
            {lines.map((l, i) => (
              <span key={l} className="line-in">
                <span style={{ animationDelay: `${120 + i * 90}ms` }}>{l}</span>
              </span>
            ))}
            <span className="line-in">
              <span style={{ animationDelay: "390ms" }}>
                to{" "}
                <span className="relative inline-block">
                  ship.
                  <span aria-hidden className="absolute -bottom-[0.02em] left-0 -z-10 h-[0.32em] w-full bg-green" />
                </span>
              </span>
            </span>
          </h1>

          <div className="fade-in mt-8 grid gap-8 sm:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end" style={{ animationDelay: "550ms" }}>
            <p className="max-w-[34rem] text-lg leading-relaxed text-ink-2 sm:text-xl">
              Hi, I&apos;m Abdul Hadi. I work with founders and agencies in the UK, Saudi Arabia, the UAE and
              Australia, building with React, Next.js, Node.js and OpenAI, from the first call to launch day.
            </p>
            <div className="flex flex-col items-start gap-3">
              <a href="#contact" className="btn">
                Start a project <span aria-hidden>→</span>
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="link text-[15px] font-medium">
                or message me on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* ---------------- the object ---------------- */}
        <figure className="backdrop relative min-h-[100vw] overflow-hidden sm:min-h-[520px] lg:col-span-5 lg:min-h-0">
          <Keypad />
          <figcaption className="meta pointer-events-none absolute inset-x-5 bottom-5 flex flex-col gap-1 text-ink-2 sm:inset-x-8 sm:flex-row sm:justify-between sm:gap-6 lg:inset-x-10 lg:bottom-8">
            <span>Fig. 01</span>
            <span className="normal-case tracking-normal sm:text-right">
              <span className="pointer-coarse:hidden">Press A or H on your keyboard. The green key starts a conversation.</span>
              <span className="hidden pointer-coarse:inline">Tap the green key to start a conversation.</span>
            </span>
          </figcaption>
        </figure>
      </div>

      {/* ---------------- proof ---------------- */}
      <div className="border-y border-rule">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:gap-10 lg:px-10">
          <p className="meta shrink-0 text-muted">Built products for</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
            {proof.map((p, i) => (
              <li
                key={p}
                className={`font-display text-xl tracking-[-0.02em] text-ink-2 sm:text-2xl ${
                  ["font-bold", "font-medium italic", "font-semibold uppercase !text-lg sm:!text-xl tracking-[0.04em]", "font-light", "font-bold"][i % 5]
                }`}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
