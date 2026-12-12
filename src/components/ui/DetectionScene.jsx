/**
 * Illustration of a camera view with detection boxes, drawn in CSS. Decorative only: it stands for what a
 * computer vision system sees, and shows no real footage, client or result.
 */
const Person = ({ className }) => (
  <span className={`absolute border-2 border-green ${className}`}>
    <span className="absolute -top-[17px] left-[-2px] whitespace-nowrap rounded-sm bg-green px-1 font-mono text-[8px] leading-[14px] text-ink">person 0.98</span>
    <span className="absolute left-1/2 top-[8%] size-[24%] -translate-x-1/2 rounded-full bg-white/25" />
    <span className="absolute inset-x-[22%] bottom-0 top-[36%] rounded-t-xl bg-white/20" />
  </span>
);

export default function DetectionScene({ compact = false, className = "" }) {
  return (
    <div aria-hidden className={`overflow-hidden rounded-xl bg-night shadow-[0_18px_40px_-18px_rgb(19_42_62/0.6)] ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 font-mono text-[10px] text-white/80">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-400" />
          LIVE · CAM 02
        </span>
        <span className="text-white/50">3 objects</span>
      </div>
      <div
        className={`relative ${compact ? "aspect-[2/1]" : "aspect-[16/9]"}`}
        style={{ background: "linear-gradient(180deg,#2c4d66 0%,#1b3549 62%,#10202f 62%,#0b1824 100%)" }}
      >
        <span className="absolute inset-x-0 top-[62%] h-px bg-white/10" />
        <Person className="left-[10%] top-[26%] h-[52%] w-[17%]" />
        <Person className="right-[9%] top-[34%] h-[44%] w-[13%]" />
        <span className="absolute left-[42%] top-[44%] h-[36%] w-[30%] border-2 border-[#f5b73b]">
          <span className="absolute -top-[17px] left-[-2px] whitespace-nowrap rounded-sm bg-[#f5b73b] px-1 font-mono text-[8px] leading-[14px] text-ink">vehicle 0.91</span>
          <span className="absolute inset-x-[8%] top-[18%] h-[44%] rounded-md bg-white/20" />
          <span className="absolute bottom-[6%] left-[14%] size-[16%] rounded-full bg-white/30" />
          <span className="absolute bottom-[6%] right-[14%] size-[16%] rounded-full bg-white/30" />
        </span>
      </div>
      {!compact && (
        <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
          {["Detect", "Track", "Count", "Alert"].map((t) => (
            <span key={t} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/70">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
