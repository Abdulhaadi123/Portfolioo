import { profile } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import { breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: start a project",
  description: `Tell us about your project. We reply ${profile.replyTime} on working days with questions, a proposed approach and next steps. Email ${profile.email}, or book a free one-hour consultation.`,
  path: "/contact",
});

const next = [
  { title: "You send the details", text: "A few lines about what you are building is enough. The form takes about two minutes." },
  { title: `We reply ${profile.replyTime}`, text: "With initial questions, a proposed approach and next steps. Email is the best way to reach us." },
  { title: "We talk, then you get a proposal", text: "We have a free one-hour consultation to look at your business and your options. A written proposal follows, covering scope, milestones and pricing." },
];

export default function ContactPage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "Contact", path: "/contact" }])) }} />
      <Contact asPage />

      <section aria-labelledby="next-h" className="section bg-white">
        <div className="container-x">
          <p className="eyebrow">What happens next</p>
          <h2 id="next-h" className="h2 mt-4 max-w-2xl">From your message to a plan, in three steps.</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {next.map((n, i) => (
              <li key={n.title} className="card reveal p-7">
                <span className="grid size-11 place-items-center rounded-full bg-green font-display text-[15px] font-bold text-ink">{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em]">{n.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq limit={4} moreHref="/process#faq" />
    </main>
  );
}
