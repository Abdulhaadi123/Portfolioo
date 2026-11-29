import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap", weight: ["400"] });

const description =
  "Abdul Hadi is a full-stack & AI developer who builds AI-powered web apps, iOS and Android apps and SaaS platforms for startups and agencies, from first call to launch.";

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://portfolioo-beta-rouge.vercel.app"),
  title: "Abdul Hadi — Full-Stack & AI Developer",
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
  ],
  authors: [{ name: "Abdul Hadi", url: "https://github.com/Abdulhaadi123" }],
  creator: "Abdul Hadi",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abdul Hadi — Full-Stack & AI Developer",
    description,
    url: "https://portfolioo-beta-rouge.vercel.app/",
    siteName: "Abdul Hadi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hadi — Full-Stack & AI Developer",
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Hadi",
  jobTitle: "Full-stack & AI developer",
  url: "https://portfolioo-beta-rouge.vercel.app/",
  email: "mailto:abdulhadi86411@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  sameAs: ["https://github.com/Abdulhaadi123", "https://www.linkedin.com/in/abdul-hadi-6b2162247/"],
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
        {children}
        <Toaster position="top-right" />
        <Analytics />
      </body>
    </html>
  );
}
