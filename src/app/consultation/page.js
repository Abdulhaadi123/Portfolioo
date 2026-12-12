import { ArrowRight, Check, Clock, Globe, MessageSquareText, Video } from "lucide-react";
import { consultation, profile } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export const metadata = pageMetadata({
  title: "Free 1-hour consultation for your business",
  description:
    "Book a free one-hour consultation. We look at how your business runs, where time and money are lost, and which technology (AI, automation, computer vision, web or mobile) would make it faster and easier. No obligation.",
  path: "/consultation",
});

const glance = [
  { Icon: Clock, term: "Length", value: "One hour" },
  { Icon: Check, term: "Cost", value: "Free, no obligation" },
  { Icon: Video, term: "Format", value: "Online video call" },
  { Icon: MessageSquareText, term: "Confirmation", value: `By email ${profile.replyTime}` },
  { Icon: Globe, term: "Time zones", value: "UK, Gulf, Australia and US" },
];

export default function ConsultationPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Free consultation", path: "/consultation" }]}
        eyebrow="Free consultation"
        title="One hour to find out how your business could run faster and easier."
        lead={`Sixty minutes to look at how your business runs today, where time and effort are being lost, and which technology (AI, automation, computer vision, a web or mobile app) would help most. It is free, and there is no obligation to work with me.`}
        actions={
          <>
            <a href="#contact" className="btn group">
              Request your free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#cover" className="btn btn-outline">
              What we will cover
            </a>
          </>
        }
        aside={
          <div className="card bg-mist p-7 sm:p-8">
            <p className="label">At a glance</p>
            <ul className="mt-4 divide-y divide-rule">
              {glance.map(({ Icon, term, value }) => (
                <li key={term} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-navy shadow-[inset_0_0_0_1px_var(--color-rule)]">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-[13px] text-muted">{term}</span>
                    <span className="block font-medium">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section id="cover" aria-labelledby="cover-h" className="section bg-mist !pt-14 lg:!pt-20">
        <div className="container-x">
          <SectionHeader
            eyebrow="What we will talk about"
            title={<span id="cover-h">A practical conversation about your business, not a sales pitch.</span>}
            intro="We follow what matters most to you. These are the areas we usually cover."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:mt-14">
            {consultation.topics.map((t, i) => (
              <li key={t.title} className="card reveal bg-white p-7">
                <span className="font-display text-sm font-semibold text-green-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.015em]">{t.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="audience-h" className="section bg-white">
        <div className="container-x">
          <SectionHeader eyebrow="Who it is for" title={<span id="audience-h">Useful if any of these sound familiar.</span>} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            {consultation.audience.map((a) => (
              <li key={a.title} className="card reveal p-7">
                <h3 className="text-xl font-semibold tracking-[-0.015em]">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-h" className="section bg-navy text-white">
        <div className="container-x">
          <p className="eyebrow eyebrow-dark">How it works</p>
          <h2 id="how-h" className="h2 mt-4 max-w-2xl">From request to recommendations in four steps.</h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {consultation.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="grid size-10 place-items-center rounded-full bg-green font-display text-sm font-bold text-ink">{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="prepare-h" className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">How to prepare</p>
            <h2 id="prepare-h" className="h2 mt-4">Nothing is required. These help.</h2>
            <ul className="mt-8 space-y-4">
              {consultation.prepare.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-ink-2">
                  <Check size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-green-2" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-navy-2 p-8 text-white sm:p-10">
              <p className="eyebrow eyebrow-dark">What you leave with</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-[1.7rem]">{consultation.takeaway}</p>
              <a href="#contact" className="btn mt-8">
                Request your free consultation <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Faq
        items={consultation.faqs}
        schema
        bg="bg-white"
        cta={{ href: "#contact", label: "Request your consultation" }}
        title="Questions about the consultation."
        intro="Everything you may want to know before you request a time."
      />

      <Contact variant="consultation" />
    </main>
  );
}
