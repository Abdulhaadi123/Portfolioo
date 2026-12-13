import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import { AboutCard, Principles, Reach, Story, Toolbox } from "@/components/About";
import CtaBand from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "About us: an AI, computer vision and full-stack development team",
  description:
    "A team of full-stack, AI and computer vision developers in Multan, Pakistan, led by Abdul Hadi, with 5+ years of experience building web, mobile, AI and vision systems for clients in the UK, Gulf and Australia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About"
        title="One team, from the database to the AI."
        lead="A full-stack team that owns the interface, the API, the data model, the AI and the computer vision, so you deal with one team that is accountable for the result."
        actions={
          <Link href="/consultation" className="btn group">
            Book a free consultation <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        }
        aside={<AboutCard />}
      />
      <Story />
      <Principles />
      <Toolbox />
      <Reach />
      <CtaBand />
    </main>
  );
}
