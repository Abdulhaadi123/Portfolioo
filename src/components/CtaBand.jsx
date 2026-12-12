import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

/** Closing call to action for pages that do not carry the full enquiry form. */
export default function CtaBand({
  title = "Have a project in mind?",
  text = `Tell me what you are building. I reply ${profile.replyTime} with questions, a proposed approach and next steps.`,
  className = "",
}) {
  return (
    <section aria-labelledby="cta-h" className={`bg-white pb-16 pt-4 lg:pb-24 ${className}`}>
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-navy-2 px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <span aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-green/15 blur-2xl" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <h2 id="cta-h" className="h2">{title}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              <Link href="/contact" className="btn group">
                Start a project <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                <MessageCircle size={17} /> WhatsApp
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost-dark">
                <Mail size={17} /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
