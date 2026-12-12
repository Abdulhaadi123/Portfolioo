import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import LeadTracking from "@/components/LeadTracking";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import { SITE_URL } from "@/lib/site";
import { profile } from "@/data/portfolio";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap", weight: ["400"] });

const description =
  "Abdul Hadi is a full-stack, AI and computer vision developer. He builds AI-powered web and mobile apps, SaaS platforms and camera-based vision systems for startups and businesses. Book a free 1-hour consultation.";

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Abdul Hadi — AI, Computer Vision & Full-Stack Developer", template: "%s | Abdul Hadi" },
  description,
  robots: { index: true, follow: true },
  keywords: [
    "Abdul Hadi",
    "hire full-stack developer",
    "freelance Next.js developer",
    "AI developer for hire",
    "MERN stack developer",
    "React developer",
    "Node.js developer",
    "RAG and AI agents",
    "SaaS development",
    "AI mobile app developer",
    "iOS and Android app development",
    "computer vision developer",
    "object detection",
    "video analytics",
    "AI camera systems",
    "OpenCV developer",
  ],
  authors: [{ name: "Abdul Hadi", url: "https://github.com/Abdulhaadi123" }],
  creator: "Abdul Hadi",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abdul Hadi — AI, Computer Vision & Full-Stack Developer",
    description,
    url: `${SITE_URL}/`,
    siteName: "Abdul Hadi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hadi — AI, Computer Vision & Full-Stack Developer",
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Hadi",
  jobTitle: "Full-stack, AI & computer vision developer",
  url: `${SITE_URL}/`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  sameAs: ["https://github.com/Abdulhaadi123", "https://www.linkedin.com/in/abdul-hadi-6b2162247/"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Abdul Hadi",
  url: `${SITE_URL}/`,
};

// The markets and services named in the hero copy, so search engines can match "AI developer for hire" style queries.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Abdul Hadi: AI, computer vision & full-stack development",
  url: `${SITE_URL}/`,
  email: profile.email,
  sameAs: [profile.github, profile.linkedin],
  founder: { "@type": "Person", name: profile.name },
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  areaServed: ["United Kingdom", "Saudi Arabia", "United Arab Emirates", "Australia"],
  serviceType: ["SaaS and web app development", "AI-powered mobile app development", "AI integration", "Computer vision and video analytics", "API and backend development"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        {children}
        <Footer />
        <MobileCta />
        <Toaster position="top-right" />
        <Analytics />
        <LeadTracking />
      </body>
    </html>
  );
}
