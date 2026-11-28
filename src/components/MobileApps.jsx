import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { apps } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const StoreLink = ({ href, children, title }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-green-deep"
  >
    {children}
    <ArrowUpRight size={14} />
    <span className="sr-only"> — {title}</span>
  </a>
);

export default function MobileApps() {
  return (
    <section id="apps" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionHeading
          label="Mobile apps"
          title="Live in the stores."
          subtitle="Production apps on the App Store and Google Play that I've built and supported."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {apps.map((app) => (
            <li key={app.title} className="reveal">
              <article className="card card-hover spot group flex h-full flex-col overflow-hidden">
                <div className="relative flex h-72 items-end justify-center overflow-hidden bg-surface-alt px-6 pt-8">
                  <div aria-hidden className="bp-grid absolute inset-0 [mask-image:none]" />
                  <div className="absolute left-4 top-4 flex gap-1.5">
                    {app.appStore && <span className="platform">iOS</span>}
                    {app.playStore && <span className="platform">Android</span>}
                  </div>
                  <Image
                    src={app.image}
                    alt={`${app.title} app screenshot`}
                    width={app.w}
                    height={app.h}
                    sizes="200px"
                    className="relative h-[15.5rem] w-auto translate-y-3 rounded-t-2xl border-[5px] border-b-0 border-ink object-cover object-top shadow-card-hover transition-transform duration-500 ease-out group-hover:translate-y-0"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-line p-6">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">{app.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{app.tagline}</p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
                    {app.appStore && <StoreLink href={app.appStore} title={app.title}>App Store</StoreLink>}
                    {app.playStore && <StoreLink href={app.playStore} title={app.title}>Google Play</StoreLink>}
                    {!app.appStore && !app.playStore && <span className="text-sm text-muted">Private / enterprise app</span>}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
