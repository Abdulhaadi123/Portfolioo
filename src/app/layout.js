import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap", weight: ["400", "500"] });

const description =
  "Abdul Hadi is a full-stack & AI developer who builds web apps, APIs and AI features for startups and agencies. React, Next.js, Node.js and OpenAI, from first call to launch.";

export const viewport = {
  themeColor: "#f3f6f4",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://portfolio-react-two.vercel.app"),
  title: "Abdul Hadi · Full-stack & AI developer for hire",
  description,
  keywords: [
    "Abdul Hadi",
    "Portfolio",
    "MERN Stack Developer",
    "AI Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Generative AI",
    "RAG Pipelines",
    "Node.js Developer",
  ],
  authors: [{ name: "Abdul Hadi", url: "https://github.com/Abdulhaadi123" }],
  creator: "Abdul Hadi",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abdul Hadi · Full-stack & AI developer for hire",
    description,
    url: "https://portfolio-react-two.vercel.app/",
    siteName: "Abdul Hadi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hadi · Full-stack & AI developer for hire",
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Hadi",
  jobTitle: "Full-stack & AI developer",
  url: "https://portfolio-react-two.vercel.app/",
  email: "mailto:abdulhadi86411@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  sameAs: ["https://github.com/Abdulhaadi123", "https://www.linkedin.com/in/abdul-hadi-6b2162247/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable}`}>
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
