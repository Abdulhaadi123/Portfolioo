import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";

const pillars = [
  {
    no: "01",
    title: "Full-stack web",
    text: "React, Next.js and Node.js products with clean APIs, real-time features and solid data models.",
  },
  {
    no: "02",
    title: "Generative AI",
    text: "RAG pipelines, vector search, AI agents and speech AI that hold up in production.",
  },
  {
    no: "03",
    title: "Mobile backends",
    text: "Auth, push notifications and sync for apps live on the App Store and Google Play.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow">About</p>
            <h2 className="mt-5 text-balance text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
              An engineer who owns the whole stack.
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="chip gap-2">
                <MapPin size={14} className="text-green-deep" /> {profile.location}
              </span>
              <span className="chip gap-2">
                <span className="size-2 rounded-full bg-green" /> Open to work
              </span>
            </div>
          </div>

          <div className="reveal space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p>
              I&apos;m a MERN Stack Developer &amp; AI Engineer with{" "}
              <strong className="font-semibold text-ink">3+ years</strong> of hands-on experience building scalable,
              high-performance web applications with React, Next.js, Node.js, Express.js, MongoDB and TypeScript.
            </p>
            <p>
              I also build production-level Generative AI systems — RAG pipelines, vector databases, AI agents and
              speech AI integrations — bridging the gap between LLMs and deterministic business logic. I&apos;ve delivered
              SaaS platforms, RESTful backends and AI-powered tools across healthcare, sales, HR and consumer apps.
            </p>
            <div className="card flex items-center gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-white">
                <GraduationCap size={20} />
              </span>
              <div>
                <p className="text-base font-semibold text-ink">{profile.education.degree}</p>
                <p className="text-sm text-muted">{profile.education.school}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.no} className="reveal spot group relative bg-white p-8 transition-colors hover:bg-surface-alt sm:p-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-muted">{p.no}</span>
                <ArrowUpRight
                  size={20}
                  className="text-line-strong transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green-deep"
                />
              </div>
              <h3 className="mt-10 flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
                {p.title}
                {p.no === "02" && <Sparkles size={18} className="text-green-deep" />}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-green transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
