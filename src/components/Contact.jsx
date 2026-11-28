"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

const contactItems = [
  { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { Icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { Icon: Linkedin, label: "LinkedIn", value: "Abdul Hadi", href: profile.linkedin },
  { Icon: Github, label: "GitHub", value: "github.com/Abdulhaadi123", href: profile.github },
];

const inputClass =
  "peer w-full rounded-xl border border-line bg-white px-4 pb-2.5 pt-6 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-transparent focus:border-green-deep focus:ring-4 focus:ring-green/20";
const labelClass =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.currentTarget.elements.botcheck?.checked) return; // honeypot
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "cfb81423-c073-45c2-96ec-e864c3a4a493",
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio Message from ${form.name}`,
          from_name: "Abdul Hadi Portfolio",
        }),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || "Failed to send message");
      toast.success("Message sent!", { description: "Thanks — it landed straight in my inbox. I'll reply within 24 hours." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong.", { description: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" data-dark className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden className="bp-grid-dark absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -left-40 top-1/3 size-[480px] rounded-full bg-green/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1360px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow !text-white/70">Contact</p>
          <h2 className="mt-5 text-balance text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
            Planning a project?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Whether it&apos;s a full-stack web app, an AI-powered system or a mobile backend — tell me about it. I
            usually reply within 24 hours.
          </p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {contactItems.map(({ Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition-colors group-hover:border-green group-hover:bg-green group-hover:text-ink">
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">{label}</span>
                    <span className="block truncate text-[15px] text-white">{value}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
            <MapPin size={14} className="text-green" /> {profile.location}
          </p>
        </div>

        <div className="reveal lg:col-span-6 lg:col-start-7">
          <form onSubmit={onSubmit} className="rounded-[1.5rem] bg-white p-6 text-ink shadow-2xl shadow-black/20 sm:p-10">
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">Send a message</h3>
            <p className="mt-1.5 text-sm text-muted">Goes straight to my inbox — no sign-up, no spam.</p>
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="relative">
                <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} className={inputClass} placeholder="Your name" />
                <label htmlFor="name" className={labelClass}>Your name</label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={inputClass} placeholder="you@company.com" />
                <label htmlFor="email" className={labelClass}>Email</label>
              </div>
            </div>
            <div className="relative mt-4">
              <textarea id="message" name="message" required rows={6} value={form.message} onChange={onChange} className={`${inputClass} resize-none`} placeholder="Tell me about your project" />
              <label htmlFor="message" className={labelClass}>Project details</label>
            </div>

            <button type="submit" disabled={sending} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60">
              {sending ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> Sending…
                </>
              ) : (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
