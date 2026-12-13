import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { apps, caseStudies, library } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import Work from "@/components/Work";
import Library from "@/components/Library";
import Apps from "@/components/Apps";
import CtaBand from "@/components/CtaBand";
import VisionExamples from "@/components/VisionExamples";
import Testimonials from "@/components/Testimonials";

export const metadata = pageMetadata({
  title: "Work: case studies and products",
  description:
    "Case studies and products built for real clients: an AI clinical platform, a sales coaching SaaS, e-commerce, construction and collectibles sites, AI voice agents and published iOS and Android apps.",
  path: "/work",
});

export default function WorkPage() {
  const stats = [
    { value: String(caseStudies.length), label: "Detailed case studies" },
    { value: String(library.length), label: "Platforms and apps in the project library" },
    { value: String(apps.length), label: "Published iOS and Android apps" },
  ];
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }]}
        eyebrow="Work"
        title="Case studies and products we have built."
        lead="Live websites, SaaS platforms, AI voice agents and mobile apps for clients in healthcare, sales, retail, construction, finance, travel and education, plus example computer vision solutions."
        actions={
          <Link href="/consultation" className="btn group">
            Book a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
        aside={
          <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-rule">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end lg:flex-row-reverse lg:items-center lg:justify-end lg:gap-6 lg:py-5 lg:first:pt-0 lg:last:pb-0">
                <dt className="mt-1 text-[13px] leading-snug text-muted lg:mt-0 lg:text-base">{s.label}</dt>
                <dd className="font-display text-4xl font-semibold tracking-[-0.03em] text-navy lg:min-w-[4.5rem] lg:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <Work showHeader={false} />
      <Library />
      <Apps />
      <VisionExamples showLink />
      <Testimonials />
      <CtaBand />
    </main>
  );
}
