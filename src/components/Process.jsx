import { process } from "@/data/portfolio";

const pad = (n) => String(n).padStart(2, "0");

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="opener text-rule">
          <span className="meta text-muted">04</span>
          <span className="meta text-ink">Process</span>
          <span className="meta hidden text-muted sm:inline">How we work together</span>
        </div>

        <h2 className="reveal mt-12 max-w-3xl text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:mt-16">
          A clear process from first call to launch.
        </h2>

        <ol className="mt-14 grid border-t border-ink sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {process.map((p, i) => (
            <li
              key={p.title}
              className="reveal relative border-b border-rule py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-display text-7xl font-light tracking-[-0.06em] text-navy sm:text-8xl">{pad(i + 1)}</span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="meta mt-1 text-green-ink">{p.time}</p>
              <p className="mt-4 leading-relaxed text-ink-2">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
