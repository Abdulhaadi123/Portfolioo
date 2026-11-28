"use client";

import { useState } from "react";
import { toast } from "sonner";
import { budgets, profile, projectTypes, timelines } from "@/data/portfolio";

const WEB3FORMS_KEY = "cfb81423-c073-45c2-96ec-e864c3a4a493";

function Choices({ name, label, options }) {
  return (
    <fieldset>
      <legend className="meta mb-3 text-muted">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="choice relative">
            <input type="radio" name={name} value={o} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Select({ name, label, options }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select name={name} defaultValue="" className="field cursor-pointer appearance-none pr-8">
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-muted">
        ▾
      </span>
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);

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
          subject: `New project enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
          from_name: "Abdul Hadi — portfolio",
          name: data.name,
          email: data.email,
          company: data.company || "—",
          project_type: data.type || "—",
          budget: data.budget || "—",
          timeline: data.timeline || "—",
          message: data.message,
        }),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || "The message could not be sent.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("idle");
      toast.error("That didn't go through.", { description: `${err.message} You can also email ${profile.email}.` });
    }
  };

  return (
    <section id="contact" className="bg-green py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-ink/30">
          <span className="meta text-ink/70">07</span>
          <span className="meta text-ink">Contact</span>
          <span className="meta hidden text-ink/70 sm:inline">Reply {profile.replyTime}</span>
        </div>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl">
              Tell me what you&apos;re building.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed sm:text-xl">
              A few lines is enough. I&apos;ll reply {profile.replyTime} with questions, a rough plan, or an honest
              &ldquo;I&apos;m not the right fit&rdquo;.
            </p>

            <div className="mt-10 flex flex-col items-start gap-6">
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                Message me on WhatsApp <span aria-hidden>↗</span>
              </a>
              <div>
                <p className="meta text-ink/60">Email</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-4">
                  <a href={`mailto:${profile.email}`} className="text-xl font-medium underline decoration-2 underline-offset-[6px] sm:text-2xl">
                    {profile.email}
                  </a>
                  <button type="button" onClick={copyEmail} className="meta text-ink/70 hover:text-ink" aria-live="polite">
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  GitHub
                </a>
                <a href={profile.phoneHref} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {profile.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === "sent" ? (
              <div className="bg-paper p-8 sm:p-12" role="status">
                <p className="meta text-green-ink">Received</p>
                <p className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em]">Thanks. It&apos;s in my inbox.</p>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-2">
                  I&apos;ll get back to you {profile.replyTime}. If it&apos;s urgent, WhatsApp is the quickest way to reach me.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="link mt-8 font-medium">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="bg-paper p-6 sm:p-10" aria-label="Project enquiry">
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input id="name" name="name" required autoComplete="name" placeholder="Your name *" className="field" />
                  </label>
                  <label className="block">
                    <span className="sr-only">Email</span>
                    <input name="email" type="email" required autoComplete="email" placeholder="Email *" className="field" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Company or website</span>
                    <input name="company" autoComplete="organization" placeholder="Company or website (optional)" className="field" />
                  </label>
                </div>

                <div className="mt-9">
                  <Choices name="type" label="What do you need?" options={projectTypes} />
                </div>
                <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  <Select name="budget" label="Budget" options={budgets} />
                  <Select name="timeline" label="Timeline" options={timelines} />
                </div>

                <label className="mt-8 block">
                  <span className="sr-only">Project details</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="A few lines about the project *"
                    className="field resize-y"
                  />
                </label>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button type="submit" disabled={status === "sending"} className="btn btn-dark disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send project details"} <span aria-hidden>→</span>
                  </button>
                  <span className="text-sm text-muted">Goes straight to my inbox. No newsletter, ever.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
