/** Eyebrow + title on the left, optional intro / actions on the right (stacked on small screens). */
export default function SectionHeader({ eyebrow, title, intro, action = null, dark = false, className = "" }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}>
      <div className="lg:col-span-7">
        <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p>
        <h2 className={`h2 mt-4 ${dark ? "text-white" : ""}`}>{title}</h2>
      </div>
      {(intro || action) && (
        <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
          {intro && <p className={`lead max-w-md lg:text-right ${dark ? "!text-white/70" : ""}`}>{intro}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
