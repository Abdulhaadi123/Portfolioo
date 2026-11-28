import { faqs } from "@/data/portfolio";

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-rule">
          <span className="meta text-muted">06</span>
          <span className="meta text-ink">FAQ</span>
          <span className="meta hidden text-muted sm:inline">Before you ask</span>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <h2 className="reveal text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:col-span-4">
            Questions clients usually ask.
          </h2>
          <div className="border-t border-ink lg:col-span-7 lg:col-start-6">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-rule" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-xl font-medium tracking-[-0.01em] transition-colors hover:text-navy sm:text-2xl">
                  {f.q}
                  <span aria-hidden className="mt-1 grid size-7 shrink-0 place-items-center border border-ink text-lg leading-none">
                    <span className="faq-icon block transition-transform duration-300">+</span>
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-lg leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
