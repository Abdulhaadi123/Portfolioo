import Hero from "@/components/Hero";
import Services from "@/components/Services";
import VisionBand from "@/components/VisionBand";
import Work from "@/components/Work";
import Why from "@/components/Why";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <VisionBand />
      <Work compact />
      <Why bg="bg-mist" />
      <Testimonials />
      <Process />
      <Pricing />
      <Faq limit={4} bg="bg-white" moreHref="/process#faq" />
      <CtaBand />
    </main>
  );
}
