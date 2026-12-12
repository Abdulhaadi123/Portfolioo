import { Download } from "lucide-react";
import { experience, facts, industries, principles, profile, proof, toolboxGroups } from "@/data/portfolio";
import SectionHeader from "@/components/ui/SectionHeader";

/** Facts and experience, shown beside the About page introduction. */
export function AboutCard() {
  return (
    <aside className="card p-7 sm:p-8">
      <dl className="divide-y divide-rule">
        {facts.map((f) => (
          <div key={f.term} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4 first:pt-0">
            <dt className="label pt-0.5">{f.term}</dt>
            <dd className="font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
      <p className="label mt-8">Experience</p>
      <ol className="mt-4 space-y-4 border-l-2 border-rule pl-5">
        {experience.map((e) => (
          <li key={e.company} className="relative">
            <span aria-hidden className="absolute -left-[27px] top-1.5 size-3 rounded-full border-2 border-white bg-green" />
            <p className="font-semibold">{e.company}</p>
            <p className="text-sm text-muted">
              {e.role} · {e.period}
            </p>
          </li>
        ))}
      </ol>
      <a href={profile.cv} download className="btn btn-outline mt-8 w-full">
        <Download size={17} /> Download CV
      </a>
    </aside>
  );
}

export function Story() {
  return (
    <section aria-labelledby="story-h" className="section bg-mist !pt-14 lg:!pt-20">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">My approach</p>
          <h2 id="story-h" className="h2 mt-4">One person accountable for the whole result.</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-2 lg:col-span-8">
          <p>
            I&apos;m Abdul Hadi, a full-stack developer based in Multan, Pakistan, with more than three years of experience
            delivering production software. I take ownership of features end to end: the interface, the API, the data model
            and the AI integration.
          </p>
          <p>
            Working with one engineer across the whole stack means fewer hand-offs, faster decisions and a product that
            stays consistent as it grows. You can expect clear written updates, candid technical advice, and the same care
            for authentication, background jobs and infrastructure as for the features your users see.
          </p>
          <p>
            I work with founders, agencies and product teams, and most of my clients are in the UK, Saudi Arabia, the UAE
            and Australia.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section aria-labelledby="principles-h" className="section bg-white">
      <div className="container-x">
        <SectionHeader eyebrow="How I work" title={<span id="principles-h">What you can expect day to day.</span>} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14">
          {principles.map((p, i) => (
            <li key={p.title} className="card reveal p-7 sm:p-8">
              <span className="font-display text-sm font-semibold text-green-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Toolbox() {
  return (
    <section aria-labelledby="toolbox-h" className="section bg-mist">
      <div className="container-x">
        <SectionHeader
          eyebrow="Toolbox"
          title={<span id="toolbox-h">The tools behind the work.</span>}
          intro="Chosen for each project. These are the ones I use most."
        />
        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {toolboxGroups.map((g) => (
            <div key={g.group} className="card bg-white p-6">
              <dt className="label">{g.group}</dt>
              <dd>
                <ul className="mt-4 space-y-2">
                  {g.items.map((t) => (
                    <li key={t} className="font-medium text-ink-2">{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Reach() {
  return (
    <section aria-labelledby="reach-h" className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow">Working with clients abroad</p>
          <h2 id="reach-h" className="h2 mt-4">Based in Pakistan, working to your hours.</h2>
          <p className="lead mt-5 max-w-lg">
            I work on Pakistan Standard Time (UTC+5), which overlaps with Gulf and UK business hours, and I schedule calls
            around clients in the US and Australia.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["United Kingdom", "Saudi Arabia", "United Arab Emirates", "Australia"].map((c) => (
              <li key={c} className="chip">{c}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <p className="label">Sectors I have worked in</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {industries.map((i) => (
              <li key={i} className="chip">{i}</li>
            ))}
          </ul>
          <p className="label mt-10">Selected clients and products</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {proof.map((p) => (
              <li key={p} className="font-display text-lg font-semibold tracking-[-0.01em] text-ink-2/80">{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
