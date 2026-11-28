import { Download } from "lucide-react";
import { experience, facts, profile, toolbox } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">About</p>
          <h2 className="h2 mt-4">One developer, from the database to the AI.</h2>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-2">
            <p>
              I&apos;m Abdul Hadi, a full-stack developer based in Multan, Pakistan, with more than three years of
              experience delivering production software. I take ownership of features end to end: the interface, the
              API, the data model and the AI integration.
            </p>
            <p>
              Working with one engineer across the whole stack means fewer hand-offs, faster decisions and a product
              that stays consistent as it grows. You can expect clear written updates, candid technical advice, and the
              same care for authentication, background jobs and infrastructure as for the features your users see.
            </p>
          </div>
          <ul className="mt-8 flex max-w-2xl flex-wrap gap-2">
            {toolbox.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-outline mt-9">
            <Download size={17} /> Download CV
          </a>
        </div>

        <aside className="card self-start p-7 sm:p-8 lg:col-span-5">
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
        </aside>
      </div>
    </section>
  );
}
