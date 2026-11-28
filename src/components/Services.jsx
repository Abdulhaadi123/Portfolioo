import { services } from "@/data/portfolio";

const pad = (n) => String(n).padStart(2, "0");

export default function Services() {
  return (
    <section id="services" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-white/30">
          <span className="meta text-white/60">01</span>
          <span className="meta text-white">Services</span>
          <span className="meta hidden text-white/60 sm:inline">What I can build for you</span>
        </div>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="reveal text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
                Four ways I can help your product.
              </h2>
              <p className="reveal mt-6 max-w-sm text-lg leading-relaxed text-white/70">
                Most projects are a mix of these. Tell me where you are and I&apos;ll tell you, honestly, what it takes to
                get where you want to be.
              </p>
              <a href="#contact" className="link reveal mt-8 inline-block text-lg font-medium text-white">
                Not sure which? Ask me
              </a>
            </div>
          </div>

          <ol className="lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.title} className="reveal group border-t border-white/15 py-10 first:border-t-0 first:pt-0 lg:first:pt-0">
                <div className="grid gap-6 md:grid-cols-8 md:gap-8">
                  <span className="font-mono text-sm text-green md:col-span-1 md:pt-3">{pad(i + 1)}</span>
                  <div className="md:col-span-7">
                    <h3 className="text-3xl font-semibold tracking-[-0.03em] sm:text-[2.6rem] sm:leading-[1.05]">{s.title}</h3>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">{s.pitch}</p>
                    <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)]">
                      <div>
                        <p className="meta text-white/50">You get</p>
                        <ul className="mt-3 space-y-2">
                          {s.gets.map((g) => (
                            <li key={g} className="flex gap-3 text-[15px] text-white/90">
                              <span aria-hidden className="mt-[0.62em] h-px w-3 shrink-0 bg-green" />
                              {g}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="meta text-white/50">Seen in</p>
                        <ul className="mt-3 space-y-2 text-[15px]">
                          {s.seen.map((x) => (
                            <li key={x}>
                              <a href="#work" className="text-white/90 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-green">
                                {x}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
