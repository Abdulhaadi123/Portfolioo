import { techStrip } from "@/data/portfolio";

export default function TechMarquee() {
  const items = [...techStrip, ...techStrip];
  return (
    <section aria-label="Technologies" className="marquee-wrap relative overflow-hidden border-y border-line bg-surface py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
      <ul className="marquee flex w-max items-center gap-10 sm:gap-14">
        {items.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= techStrip.length}
            className="flex items-center gap-10 whitespace-nowrap text-lg font-medium tracking-[-0.01em] text-ink-soft/70 sm:gap-14 sm:text-xl"
          >
            {t}
            <span className="size-1.5 rounded-full bg-green" />
          </li>
        ))}
      </ul>
    </section>
  );
}
