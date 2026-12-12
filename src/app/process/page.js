import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clientNeeds, engagement, profile } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Process from "@/components/Process";
import Why from "@/components/Why";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Process, pricing models and FAQ",
  description:
    "How a project runs from the first 30-minute call to launch: written proposal, fixed-price milestones or weekly billing, weekly demos on staging, and you own the code from day one.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Process", path: "/process" }]}
        eyebrow="Process"
        title="How a project runs, from the first call to launch."
        lead="No surprises. You know what is being built, what it costs and when it ships, and you see working software every week."
        actions={
          <>
            <Link href="/contact" className="btn group">
              Book the first call <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a href="#faq" className="btn btn-outline">
              Read the FAQ
            </a>
          </>
        }
      />

      <Process detailed />

      <section aria-labelledby="models-h" className="section bg-white">
        <div className="container-x">
          <SectionHeader
            eyebrow="Ways to work together"
            title={<span id="models-h">Pricing that fits the shape of the work.</span>}
            intro="Which one suits you is something we settle on the first call."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            {engagement.map((e, i) => (
              <li key={e.title} className="card reveal p-7">
                <span className="grid size-10 place-items-center rounded-full bg-navy font-display text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.015em]">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Why bg="bg-mist" />

      <section aria-labelledby="needs-h" className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">What I ask of you</p>
            <h2 id="needs-h" className="h2 mt-4">A good project takes two people.</h2>
            <p className="lead mt-5">Three things that keep the work moving.</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
            {clientNeeds.map((n, i) => (
              <li key={n.title} className="card reveal p-6">
                <span className="font-display text-sm font-semibold text-green-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.015em]">{n.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq schema />
      <CtaBand text={`Book the free 30-minute call, or send a few details now. I reply ${profile.replyTime} on working days.`} />
    </main>
  );
}
