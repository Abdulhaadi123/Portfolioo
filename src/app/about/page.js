import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import { AboutCard, Principles, Reach, Story, Toolbox } from "@/components/About";
import CtaBand from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "About Abdul Hadi, AI, computer vision and full-stack developer",
  description:
    "Abdul Hadi is a full-stack, AI and computer vision developer in Multan, Pakistan with 5+ years of experience, building web, mobile, AI and vision systems for clients in the UK, Gulf and Australia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About"
        title="One developer, from the database to the AI."
        lead="A full-stack developer who owns the interface, the API, the data model, the AI and the computer vision, so you deal with one person who is accountable for the result."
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
