import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import DetectionScene from "@/components/ui/DetectionScene";

const points = [
  "Detect, count and track people, vehicles and products",
  "Catch defects, safety issues and missing items automatically",
  "Turn photos and scanned documents into clean data",
];

/** Home-page feature band for computer vision, carrying the tagline. */
export default function VisionBand() {
  return (
    <section aria-labelledby="vision-h" className="bg-night py-20 text-white lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow eyebrow-dark">Computer vision</p>
          <h2 id="vision-h" className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Your camera doesn&apos;t just capture footage.{" "}
            <span className="text-green-3">It understands it.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Most cameras record everything and explain nothing. I build computer vision systems that turn video, photos and
            documents into counts, checks and alerts, so your team acts on what the camera sees.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-white/85">
                <Check size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-green-3" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/services/vision" className="btn group">
              Explore computer vision <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/consultation" className="btn btn-ghost-dark">
              Book a free consultation
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <DetectionScene className="mx-auto w-full max-w-[560px] ring-1 ring-white/10" />
        </div>
      </div>
    </section>
  );
}
