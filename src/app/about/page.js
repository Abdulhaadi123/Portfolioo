import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import { AboutCard, Principles, Reach, Story, Toolbox } from "@/components/About";
import CtaBand from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "About Abdul Hadi, full-stack and AI developer",
  description:
    "Abdul Hadi is a full-stack and AI developer in Multan, Pakistan, building web apps, mobile apps, APIs and AI features for founders, agencies and product teams in the UK, Saudi Arabia, the UAE and Australia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About"
        title="One developer, from the database to the AI."
        lead="A full-stack developer who owns the interface, the API, the data model and the AI integration, so you deal with one person who is accountable for the result."
        actions={
          <Link href="/contact" className="btn group">
            Work with me <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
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
