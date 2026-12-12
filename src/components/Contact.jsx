"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Copy, Github, Linkedin, Mail, Video } from "lucide-react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { budgets, consultation, discussOptions, profile, projectTypes, timelines } from "@/data/portfolio";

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
 * `variant` is "project" (a project enquiry) or "consultation" (a request for the free 1-hour consultation).
 * `topic` is the case study or service the visitor came from (`kind` says which), so the enquiry says what they were looking at.
 * `defaultType` pre-selects one of the "What do you need?" options.
 * `asPage` makes it the main content of /contact: an h1 and room for the fixed header.
 */
export default function Contact({ variant = "project", topic, kind = "case study", defaultType, asPage = false }) {
  const isMeeting = variant === "consultation";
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
    const fd = new FormData(form);
    const data = Object.fromEntries(fd);
    if (data.botcheck) return; // honeypot
    const discuss = fd.getAll("discuss");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: isMeeting
            ? `Free consultation request from ${data.name}${data.company ? ` (${data.company})` : ""}`
            : `New ${data.type || "project"} enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
          from_name: isMeeting ? "Abdul Hadi — Consultation request" : "Abdul Hadi — Website enquiry",
          name: data.name,
          email: data.email,
          company: data.company || "—",
          ...(isMeeting
            ? {
                meeting_request: `${consultation.title}`,
                discussion_topics: discuss.length ? discuss.join(", ") : "—",
                preferred_time: data.preferred_time || "—",
              }
            : {
                project_type: data.type || "—",
                budget: data.budget || "—",
                timeline: data.timeline || "—",
              }),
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
      if (isMeeting) {
        track("consultation_requested", { topics: discuss.join(", ") || "unspecified" });
      } else {
        track("enquiry_submitted", { project_type: data.type || "unspecified", budget: data.budget || "unspecified", from: topic || window.location.pathname });
      }
      form.reset();
    } catch (err) {
      setStatus("idle");
      track(isMeeting ? "consultation_failed" : "enquiry_failed", { from: topic || window.location.pathname });
      toast.error("Your message could not be sent.", { description: `${err.message} Please email ${profile.email} instead.` });
    }
  };

  const channels = [
    ...(profile.booking ? [{ Icon: CalendarCheck, label: "Book a call", value: "Pick a time that suits you", href: profile.booking, track: "booking" }] : []),
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...(isMeeting ? [] : [{ Icon: Video, label: "Free consultation", value: "One hour, no obligation", href: "/consultation" }]),
    { Icon: Linkedin, label: "LinkedIn", value: "Abdul Hadi", href: profile.linkedin },
    { Icon: Github, label: "GitHub", value: "Abdulhaadi123", href: profile.github },
  ];

  const heading = isMeeting ? "Request your free consultation." : "Let’s talk about your project.";
  const lead = isMeeting
    ? `Tell me a little about your business and when suits you. I confirm a time ${profile.replyTime}, with a link to the video call.`
    : `Share a few details and I’ll respond ${profile.replyTime} with initial questions, a proposed approach and next steps.`;

  return (
    <section id="contact" aria-labelledby="contact-h" className={`bg-navy-2 text-white ${asPage ? "pb-20 pt-[calc(72px+3.5rem)] lg:pb-28 lg:pt-[calc(72px+5rem)]" : "section"}`}>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow eyebrow-dark">{isMeeting ? "Free consultation" : "Contact"}</p>
          <Heading id="contact-h" className={asPage ? "mt-4 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]" : "h2 mt-4"}>
            {heading}
          </Heading>
          <p className="lead mt-5 max-w-md !text-white/70">{lead}</p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {channels.map(({ Icon, label, value, href, track: tag }) => {
              const body = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[0.08] text-white transition-colors group-hover:bg-green group-hover:text-ink">
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-white/60">{label}</span>
                    <span className="block truncate text-[15px] text-white">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href.startsWith("/") ? (
                    <Link href={href} className="group flex items-center gap-4 py-4">
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      data-track={tag}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-4"
                    >
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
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
              <p className="mt-6 font-display text-3xl font-semibold tracking-[-0.025em]">
                {isMeeting ? "Thank you. Your request has been received." : "Thank you. Your message has been received."}
              </p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">
                {isMeeting
                  ? `I'll email you ${profile.replyTime} to confirm a time and send the video call link.`
                  : `I'll respond ${profile.replyTime}. If you'd like to talk it through, you can also request a free one-hour consultation.`}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {isMeeting ? (
                  <Link href="/work" className="btn btn-dark">
                    See my work <ArrowRight size={17} />
                  </Link>
                ) : (
                  <Link href="/consultation" className="btn btn-dark">
                    Book a free consultation <ArrowRight size={17} />
                  </Link>
                )}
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
                  track(isMeeting ? "consultation_started" : "enquiry_started", { from: topic || window.location.pathname });
                }
              }}
              className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-black/20 sm:p-10"
              aria-label={isMeeting ? "Consultation request" : "Project enquiry"}
            >
              <p className="text-xl font-semibold">{isMeeting ? "Free 1-hour consultation" : "Project enquiry"}</p>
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
                <label className="block sm:col-span-2">
                  <span className="field-label">Company or website</span>
                  <input name="company" autoComplete="organization" className="field" placeholder="company.com" />
                </label>
              </div>

              {isMeeting ? (
                <fieldset className="mt-6">
                  <legend className="field-label">What would you like to discuss?</legend>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {discussOptions.map((o) => (
                      <label key={o} className="choice relative">
                        <input type="checkbox" name="discuss" value={o} />
                        <span>{o}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <>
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
                </>
              )}

              <label className="mt-6 block">
                <span className="field-label">{isMeeting ? "Tell me about your business *" : "Project details *"}</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="field resize-y"
                  placeholder={
                    isMeeting
                      ? "What does your business do, and what would you like to make faster or easier?"
                      : topic && kind !== "service"
                        ? `What are you building, and how is it similar to ${topic}?`
                        : "What are you building, and where do you need help?"
                  }
                />
              </label>

              {isMeeting && (
                <label className="mt-6 block">
                  <span className="field-label">Preferred day and time</span>
                  <input name="preferred_time" className="field" placeholder="e.g. Tuesday afternoon, 3pm GMT. Please include your time zone." />
                </label>
              )}

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">Your details are used only to respond to your {isMeeting ? "request" : "enquiry"}.</p>
                <button type="submit" disabled={status === "sending"} className="btn shrink-0 disabled:opacity-60">
                  {status === "sending" ? "Sending…" : isMeeting ? "Request consultation" : "Send enquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
