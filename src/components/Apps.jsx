import Image from "next/image";
import { apps } from "@/data/portfolio";

export default function Apps() {
  return (
    <section id="apps" className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-rule">
          <span className="meta text-muted">03</span>
          <span className="meta text-ink">Mobile</span>
          <span className="meta hidden text-muted sm:inline">App Store · Google Play</span>
        </div>
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <h2 className="reveal text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:col-span-7">
            Ten apps in the stores, and the backends behind them.
          </h2>
          <p className="reveal max-w-md text-lg leading-relaxed text-ink-2 lg:col-span-4 lg:col-start-9">
            Consumer apps, HR tools and business apps for the UAE market. Scroll sideways to see them all.
          </p>
        </div>
      </div>

      <ul
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mt-16 sm:gap-8 sm:px-8 lg:px-[max(2.5rem,calc((100vw_-_1440px)/2_+_2.5rem))]"
        aria-label="Mobile apps"
      >
        {apps.map((a) => (
          <li key={a.title} className="shrink-0 snap-start">
            <a href={a.href} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="flex h-[380px] items-end justify-center bg-paper px-7 pt-8 sm:h-[440px] sm:px-9">
                <Image
                  src={a.image}
                  alt={`${a.title} app screenshot`}
                  width={a.w}
                  height={a.h}
                  sizes="220px"
                  loading="lazy"
                  className="h-[340px] w-auto rounded-t-[22px] border-[6px] border-b-0 border-ink object-cover object-top transition-transform duration-500 ease-out group-hover:-translate-y-2 sm:h-[400px]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-6">
                <span className="font-display text-lg font-semibold tracking-[-0.02em]">{a.title}</span>
                <span className="meta text-muted">{a.platforms}</span>
              </div>
              <span className="text-sm text-muted">{a.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
