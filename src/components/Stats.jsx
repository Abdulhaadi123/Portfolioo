const stats = [
  { value: "3+", label: "Years of hands-on engineering" },
  { value: "20+", label: "Projects delivered to production" },
  { value: "10", label: "Apps live on App Store & Google Play" },
  { value: "6", label: "Layers of the stack, end to end" },
];

export default function Stats() {
  return (
    <section data-dark aria-label="At a glance" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div aria-hidden className="bp-grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        <p className="eyebrow !text-white/70">At a glance</p>
        <dl className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="reveal flex flex-col-reverse border-l border-white/15 pl-5 sm:pl-7">
              <dt className="mt-3 max-w-[14rem] text-sm leading-snug text-white/75 sm:text-base">{s.label}</dt>
              <dd className="text-5xl font-semibold tracking-[-0.04em] text-green sm:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
