import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navLinks } from "@/data/portfolio";

export const metadata = { title: "Page not found", alternates: {}, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="bg-white pt-[72px]">
      <div className="container-x py-24 lg:py-36">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          That page does not exist.
        </h1>
        <p className="lead mt-6 max-w-xl">The link may be old or mistyped. These are the places most visitors are looking for:</p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {[{ label: "Home", href: "/" }, ...navLinks, { label: "Contact", href: "/contact" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex h-11 items-center rounded-full bg-mist px-5 font-medium text-ink-2 transition-colors hover:bg-navy hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn group mt-10">
          Start a project <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </main>
  );
}
