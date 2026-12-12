import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

/** Closing call to action for pages that do not carry the full enquiry form. */
export default function CtaBand({
  title = "Not sure where to start?",
  text = "Book a free one-hour consultation. We look at how your business runs and where technology could make it faster and easier. No obligation, no sales pitch.",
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
              <Link href="/consultation" className="btn group">
                Book a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/contact" className="btn btn-ghost-dark">
                Start a project
              </Link>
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
