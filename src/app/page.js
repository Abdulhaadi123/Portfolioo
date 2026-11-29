import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StackExplorer from "@/components/StackExplorer";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Library from "@/components/Library";
import Apps from "@/components/Apps";
import Process from "@/components/Process";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <StackExplorer />
        <Services />
        <Work />
        <Library />
        <Apps />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
