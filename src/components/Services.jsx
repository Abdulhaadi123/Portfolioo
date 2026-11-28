import { services } from "@/data/portfolio";

const pad = (n) => String(n).padStart(2, "0");

export default function Services() {
  return (
    <section id="services" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-white/25">
          <span className="meta text-white/60">01</span>
          <span className="meta text-white">Services</span>
          <span className="meta hidden text-white/60 sm:inline">What I can build for you</span>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="reveal text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              Four ways I can help your product.
            </h2>
            <p className="reveal mt-6 max-w-sm text-lg leading-relaxed text-white/70">
              Most engagements combine several of these. Share where your product stands today and I&apos;ll recommend
              the most direct path to launch.
            </p>
            <a href="#contact" className="link reveal mt-8 inline-block text-lg font-medium text-white">
              Discuss your project
            </a>
          </div>

          <ol className="grid border-t border-white/15 sm:grid-cols-2 lg:col-span-8">
            {services.map((s, i) => (
              <li
                key={s.title}
                className={`reveal border-b border-white/15 py-9 sm:px-8 ${i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"}`}
              >
                <span className="font-mono text-sm text-green">{pad(i + 1)}</span>
                <h3 className="mt-4 text-[1.9rem] font-semibold leading-[1.05] tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.pitch}</p>
                <ul className="mt-6 space-y-1.5 text-[15px] text-white/90">
                  {s.gets.map((g) => (
                    <li key={g} className="flex gap-3">
                      <span aria-hidden className="mt-[0.68em] h-px w-3 shrink-0 bg-green" />
                      {g}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
