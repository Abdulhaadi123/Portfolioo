/**
 * Left-aligned section heading in the reference style:
 * green rule + small caps label, large tight headline, muted intro.
 */
const SectionHeading = ({ label, title, subtitle, dark = false, aside = null }) => (
  <div className="reveal mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <p className={`eyebrow ${dark ? "!text-white/70" : ""}`}>{label}</p>
      <h2
        className={`mt-5 text-balance text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
    {aside}
  </div>
);

export default SectionHeading;
