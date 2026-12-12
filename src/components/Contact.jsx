"use client";

import { useRef, useState } from "react";
import { CalendarCheck, Check, Copy, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { budgets, profile, projectTypes, timelines } from "@/data/portfolio";

const WEB3FORMS_KEY = "cfb81423-c073-45c2-96ec-e864c3a4a493";

function Select({ name, label, options }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select name={name} defaultValue="" className="field">
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Enquiry form with the other ways to reach me beside it.
 * `topic` is the case study or service the visitor came from (`kind` says which), so the enquiry says what they were looking at.
 * `defaultType` pre-selects one of the "What do you need?" options.
 * `asPage` makes it the main content of /contact: an h1 and room for the fixed header.
 */
export default function Contact({ topic, kind = "case study", defaultType, asPage = false }) {
  const Heading = asPage ? "h1" : "h2";
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // honeypot
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New ${data.type || "project"} enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
          from_name: "Abdul Hadi — Website enquiry",
          name: data.name,
          email: data.email,
          company: data.company || "—",
          whatsapp_or_phone: data.phone || "—",
          project_type: data.type || "—",
          budget: data.budget || "—",
          timeline: data.timeline || "—",
          message: data.message,
          // where the lead came from, so follow-up can start from what they were looking at
          interested_in: topic ? `${kind === "service" ? "Service" : "Case study"}: ${topic}` : "—",
          page_url: window.location.href,
          referrer: document.referrer || "direct",
          utm: ["utm_source", "utm_medium", "utm_campaign"].map((k) => new URLSearchParams(window.location.search).get(k)).filter(Boolean).join(" / ") || "—",
        }),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || "The message could not be sent.");
      setStatus("sent");
      track("enquiry_submitted", { project_type: data.type || "unspecified", budget: data.budget || "unspecified", from: topic || window.location.pathname });
      form.reset();
    } catch (err) {
      setStatus("idle");
      track("enquiry_failed", { from: topic || window.location.pathname });
      toast.error("Your message could not be sent.", { description: `${err.message} Please email ${profile.email} instead.` });
    }
  };

  const channels = [
    ...(profile.booking ? [{ Icon: CalendarCheck, label: "Book a call", value: "Free 30-minute discovery call", href: profile.booking, track: "booking" }] : []),
    { Icon: MessageCircle, label: "WhatsApp", value: "Fastest response", href: profile.whatsapp },
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { Icon: Linkedin, label: "LinkedIn", value: "Abdul Hadi", href: profile.linkedin },
    { Icon: Github, label: "GitHub", value: "Abdulhaadi123", href: profile.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-h" className={`bg-navy-2 text-white ${asPage ? "pb-20 pt-[calc(72px+3.5rem)] lg:pb-28 lg:pt-[calc(72px+5rem)]" : "section"}`}>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow eyebrow-dark">Contact</p>
          <Heading id="contact-h" className={asPage ? "mt-4 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]" : "h2 mt-4"}>
            Let&apos;s talk about your project.
          </Heading>
          <p className="lead mt-5 max-w-md !text-white/70">
            Share a few details and I&apos;ll respond {profile.replyTime} with initial questions, a proposed approach and
            next steps.
          </p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {channels.map(({ Icon, label, value, href, track: tag }) => (
              <li key={label}>
                <a
                  href={href}
                  data-track={tag}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[0.08] text-white transition-colors group-hover:bg-green group-hover:text-ink">
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-white/60">{label}</span>
                    <span className="block truncate text-[15px] text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={copyEmail} className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white" aria-live="polite">
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Email copied" : "Copy email address"}
          </button>
        </div>

        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div className="rounded-3xl bg-white p-8 text-ink sm:p-12" role="status">
              <span className="grid size-12 place-items-center rounded-full bg-green">
                <Check size={22} strokeWidth={2.5} />
              </span>
              <p className="mt-6 font-display text-3xl font-semibold tracking-[-0.025em]">Thank you. Your message has been received.</p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">
                I&apos;ll respond {profile.replyTime}. For anything urgent, please reach me on WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                  <MessageCircle size={17} /> Continue on WhatsApp
                </a>
                {profile.booking && (
                  <a href={profile.booking} data-track="booking" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    <CalendarCheck size={17} /> Book a call
                  </a>
                )}
              </div>
              <button type="button" onClick={() => setStatus("idle")} className="link mt-6">
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              onFocusCapture={() => {
                if (!started.current) {
                  started.current = true;
                  track("enquiry_started", { from: topic || window.location.pathname });
                }
              }}
              className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-black/20 sm:p-10"
              aria-label="Project enquiry"
            >
              <p className="text-xl font-semibold">Project enquiry</p>
              <p className="mt-1 text-sm text-muted">Fields marked * are required.</p>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Name *</span>
                  <input id="name" name="name" required autoComplete="name" className="field" placeholder="Jane Smith" />
                </label>
                <label className="block">
                  <span className="field-label">Email *</span>
                  <input name="email" type="email" required autoComplete="email" className="field" placeholder="jane@company.com" />
                </label>
                <label className="block">
                  <span className="field-label">Company or website</span>
                  <input name="company" autoComplete="organization" className="field" placeholder="company.com" />
                </label>
                <label className="block">
                  <span className="field-label">WhatsApp or phone</span>
                  <input name="phone" type="tel" autoComplete="tel" className="field" placeholder="Optional, for a faster reply" />
                </label>
              </div>

              <fieldset className="mt-6">
                <legend className="field-label">What do you need?</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {projectTypes.map((o) => (
                    <label key={o} className="choice relative">
                      <input type="radio" name="type" value={o} defaultChecked={o === defaultType} />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Select name="budget" label="Budget" options={budgets} />
                <Select name="timeline" label="Timeline" options={timelines} />
              </div>

              <label className="mt-6 block">
                <span className="field-label">Project details *</span>
                <textarea name="message" required rows={5} className="field resize-y" placeholder={
                    topic && kind === "service"
                      ? "What are you building, and where do you need help?"
                      : topic
                        ? `What are you building, and how is it similar to ${topic}?`
                        : "What are you building, and where do you need help?"
                  } />
              </label>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">Your details are used only to respond to your enquiry.</p>
                <button type="submit" disabled={status === "sending"} className="btn shrink-0 disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
