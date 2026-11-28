import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Abdul Hadi — MERN Stack Developer & AI Engineer building scalable web apps, mobile backends and production-level Generative AI systems.";

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://portfolio-react-two.vercel.app"),
  title: "Abdul Hadi | MERN Stack Developer & AI Engineer",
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
    title: "Abdul Hadi | MERN Stack Developer & AI Engineer",
    description,
    url: "https://portfolio-react-two.vercel.app/",
    siteName: "Abdul Hadi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Hadi | MERN Stack Developer & AI Engineer",
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Hadi",
  jobTitle: "MERN Stack Developer & AI Engineer",
  url: "https://portfolio-react-two.vercel.app/",
  email: "mailto:abdulhadi86411@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  sameAs: ["https://github.com/Abdulhaadi123", "https://www.linkedin.com/in/abdul-hadi-6b2162247/"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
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
