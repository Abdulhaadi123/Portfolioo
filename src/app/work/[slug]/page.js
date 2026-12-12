import { notFound } from "next/navigation";
import Header from "@/components/Header";
import CaseStudy from "@/components/CaseStudy";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import { caseStudies } from "@/data/portfolio";

const SITE = "https://portfolioo-beta-rouge.vercel.app";

// Only the case studies listed in src/data/portfolio.js exist; anything else is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.id }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.id === slug);
  if (!c) return {};
  const title = `${c.title} case study: ${c.industry} | Abdul Hadi`;
  const description = c.headline;
  return {
    title,
    description,
    alternates: { canonical: `/work/${c.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE}/work/${c.id}`,
      siteName: "Abdul Hadi Portfolio",
      locale: "en_US",
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.id === slug);
  if (!c) notFound();

  return (
    <>
      <Header base="/" />
      <main id="main">
        <CaseStudy c={c} />
        <Contact />
      </main>
      <Footer base="/" />
      <MobileCta />
    </>
  );
}
