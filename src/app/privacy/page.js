import { profile } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: `How ${profile.domain} handles the details you share through the enquiry form and the visit statistics it collects.`,
  path: "/privacy",
});

// EDIT: this is a plain-language notice written from how the site actually works. Have it reviewed against the
// laws that apply to you and your clients before relying on it, and update the date when you change it.
const UPDATED = "12 December 2026";

const sections = [
  {
    title: "Who is responsible",
    body: [
      `This website, ${profile.domain}, is run by ${profile.name}, a freelance developer based in ${profile.location}. You can reach me at ${profile.email}.`,
    ],
  },
  {
    title: "What I collect, and why",
    list: [
      "The enquiry form: your name, email address, and anything else you choose to type, such as your company, phone number, project type, budget, timeline and message. I use it to reply to you and to discuss your project.",
      "Where the enquiry came from: the page you were on, the site that referred you and any campaign tags in the link. This helps me understand which pages lead to conversations.",
      "Direct messages: if you email, call or message me on WhatsApp or LinkedIn, I see the details your account shares with me and what you write.",
      "Visit statistics: page views and which contact options are clicked, counted without identifying you personally (see below).",
    ],
  },
  {
    title: "How the enquiry form works",
    body: [
      "When you send the form, it is passed to Web3Forms, a form-delivery service, which forwards it to my mailbox. I read it there and reply by email, phone or WhatsApp. I do not sell your details or use them for unrelated mailing lists.",
    ],
  },
  {
    title: "Analytics and cookies",
    body: [
      "I use Vercel Web Analytics to count visits and clicks on contact links. It does not use advertising cookies or follow you across other websites. The site is hosted on Vercel, and fonts are served from the site itself rather than from Google.",
    ],
  },
  {
    title: "How long I keep things",
    body: [
      "I keep enquiries and the emails that follow for as long as they are useful for the conversation and for my business records. You can ask me to delete them at any time.",
    ],
  },
  {
    title: "Your choices",
    body: [
      `You can ask me what I hold about you, have it corrected or have it deleted by emailing ${profile.email}. I will reply ${profile.replyTime} on working days.`,
    ],
  },
  {
    title: "Other websites",
    body: [
      "This site links to client websites, app stores, LinkedIn, GitHub and WhatsApp. Those services have their own privacy practices, which I do not control.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        title="Privacy notice."
        lead={`What this website collects, why, and how to ask me to remove it. Last updated ${UPDATED}.`}
      />
      <section className="section bg-mist !pt-14 lg:!pt-20">
        <div className="container-x">
          <div className="max-w-3xl space-y-12">
            {sections.map((s) => (
              <section key={s.title} aria-labelledby={`p-${s.title.replace(/\W+/g, "-")}`}>
                <h2 id={`p-${s.title.replace(/\W+/g, "-")}`} className="font-display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h2>
                {s.body?.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-ink-2">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-relaxed text-ink-2 marker:text-green-2">
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
