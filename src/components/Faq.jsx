import Link from "next/link";
import { ArrowRight, ChevronDown, Mail, Video } from "lucide-react";
import { faqs, profile } from "@/data/portfolio";

/**
 * Accordion of questions with a "still have a question?" panel.
 * `items` defaults to the general FAQ; `limit` trims it for the home page; `schema` adds FAQPage structured data
 * (only one page should emit it for the same questions).
 */
export default function Faq({
  items = faqs,
  limit,
  schema = false,
  title = "Frequently asked questions.",
  intro = "Answers to what clients usually ask before we start.",
  moreHref,
  bg = "bg-mist",
  cta = { href: "/consultation", label: "Book a free consultation" },
}) {
  const list = limit ? items.slice(0, limit) : items;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" aria-labelledby="faq-h" className={`section ${bg}`}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-h" className="h2 mt-4">{title}</h2>
            <p className="lead mt-5">{intro}</p>

            <div className="card mt-8 bg-white p-6">
              <p className="font-semibold">Still have a question?</p>
              <p className="mt-1 text-sm text-muted">We reply {profile.replyTime} on working days.</p>
              <div className="mt-5 flex flex-col gap-2.5">
                {cta.href.startsWith("#") ? (
                  <a href={cta.href} className="btn btn-dark">
                    <Video size={17} /> {cta.label}
                  </a>
                ) : (
                  <Link href={cta.href} className="btn btn-dark">
                    <Video size={17} /> {cta.label}
                  </Link>
                )}
                <a href={`mailto:${profile.email}`} className="btn btn-outline">
                  <Mail size={17} /> Send an email
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {list.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-2xl bg-white shadow-[inset_0_0_0_1px_var(--color-rule)] transition-shadow open:shadow-[inset_0_0_0_1px_var(--color-rule-2),var(--shadow-soft)]"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 sm:px-7">
                <span className="text-[17px] font-semibold sm:text-lg">{f.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink-2 transition-colors group-hover:bg-navy group-hover:text-white group-open:bg-navy group-open:text-white">
                  <ChevronDown size={18} className="chev transition-transform duration-300" />
                </span>
              </summary>
              <p className="max-w-3xl px-6 pb-6 leading-relaxed text-muted sm:px-7">{f.a}</p>
            </details>
          ))}
          {moreHref && (
            <Link href={moreHref} className="link inline-flex items-center gap-1.5 pt-3">
              More questions and answers <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
