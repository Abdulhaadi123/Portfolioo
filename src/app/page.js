import Header from "@/components/Header";
import HeroScene from "@/components/HeroScene";
import Spotlight from "@/components/Spotlight";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import MobileApps from "@/components/MobileApps";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroScene />
        <TechMarquee />
        <About />
        <Stats />
        <Skills />
        <Experience />
        <Projects />
        <MobileApps />
        <Contact />
      </main>
      <Footer />
      <Spotlight />
    </>
  );
}
