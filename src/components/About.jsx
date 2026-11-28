import { experience, facts, profile, toolbox } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="bg-paper-2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-rule">
          <span className="meta text-muted">05</span>
          <span className="meta text-ink">About</span>
          <span className="meta hidden text-muted sm:inline">Who you&apos;ll work with</span>
        </div>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="reveal text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              One developer, from the database to the AI.
            </h2>
            <div className="reveal mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-2 sm:text-xl">
              <p>
                I&apos;m Abdul Hadi, a full-stack developer based in Multan, Pakistan, with more than three years of
                experience delivering production software. I take ownership of features end to end: the interface, the
                API, the data model and the AI integration.
              </p>
              <p>
                Working with one engineer across the whole stack means fewer hand-offs, faster decisions and a product
                that stays consistent as it grows. You can expect clear written updates, candid technical advice, and
                the same care for authentication, background jobs and infrastructure as for the features your users
                see.
              </p>
            </div>
            <p className="reveal mt-8 max-w-2xl text-[15px] leading-relaxed text-muted">
              <span className="meta mr-3 text-ink">Technologies</span>
              {toolbox.join(" · ")}
            </p>
            <a href={profile.cv} download className="link reveal mt-8 inline-block text-lg font-medium">
              Download CV (PDF)
            </a>
          </div>

          <div className="space-y-10 lg:col-span-4 lg:col-start-9">
            <dl className="reveal border-t border-ink">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-rule py-4">
                  <dt className="meta pt-1 text-muted">{f.term}</dt>
                  <dd className="text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="reveal">
              <p className="meta text-muted">Experience</p>
              <ul className="mt-3 border-t border-ink">
                {experience.map((e) => (
                  <li key={e.company} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-rule py-4">
                    <span className="font-mono text-[13px] text-muted">{e.period}</span>
                    <span>
                      <span className="block font-medium">{e.company}</span>
                      <span className="text-sm text-muted">{e.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
