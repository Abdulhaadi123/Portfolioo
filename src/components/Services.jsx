import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/portfolio";

/* ------------------------------------------------------------------ */
/* Card visuals, composed from real project screenshots                 */
/* ------------------------------------------------------------------ */

function Browser({ src, host, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-lg bg-white shadow-[0_18px_40px_-18px_rgb(19_42_62/0.45)] ring-1 ring-black/5 ${className}`}>
      <div className="flex items-center gap-1 border-b border-rule bg-mist px-2 py-1.5">
        <span className="size-1.5 rounded-full bg-rule-2" />
        <span className="size-1.5 rounded-full bg-rule-2" />
        <span className="size-1.5 rounded-full bg-rule-2" />
        {host && <span className="ml-2 truncate text-[8px] text-faint">{host}</span>}
      </div>
      <Image src={src} alt="" width={1390} height={868} sizes="300px" className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}

function Phone({ src, w, h, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-[18px] border-[4px] border-ink bg-ink shadow-[0_18px_36px_-16px_rgb(19_42_62/0.55)] ${className}`}>
      <Image src={src} alt="" width={w} height={h} sizes="120px" className="block aspect-[9/19.5] w-full rounded-[13px] object-cover object-top" />
    </div>
  );
}

const visuals = {
  web: (
    <>
      <Browser src="/work/precision-grading.webp" className="absolute left-[8%] top-[22%] w-[62%] rotate-[-3deg] opacity-90" />
      <Browser src="/work/woodward.webp" host="outboundprospecting.ai" className="absolute right-[7%] top-[12%] w-[70%]" />
    </>
  ),
  mobile: (
    <>
      <Phone src="/projects/evalpro.webp" w={324} h={720} className="absolute left-[12%] top-[18%] w-[25%] rotate-[-7deg]" />
      <Phone src="/projects/askmama.webp" w={333} h={720} className="absolute left-[36.5%] top-[9%] z-10 w-[27%]" />
      <Phone src="/projects/storymii.webp" w={324} h={720} className="absolute right-[12%] top-[18%] w-[25%] rotate-[7deg]" />
    </>
  ),
  ai: (
    <>
      <Browser src="/work/ai-voice.webp" host="ai-call-system.netlify.app" className="absolute left-[7%] top-[11%] w-[74%]" />
      <div className="absolute bottom-[7%] right-[6%] w-[46%] rounded-xl bg-white p-3 shadow-[0_18px_36px_-16px_rgb(19_42_62/0.45)] ring-1 ring-black/5">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-full bg-green text-[9px] font-bold text-ink">AI</span>
          <span className="text-[10px] font-semibold text-ink">Call summary</span>
        </div>
        <div className="mt-2 space-y-1">
          <span className="block h-1.5 w-full rounded-full bg-mist-2" />
          <span className="block h-1.5 w-4/5 rounded-full bg-mist-2" />
          <span className="block h-1.5 w-3/5 rounded-full bg-green/60" />
        </div>
      </div>
    </>
  ),
  vision: <Image src="/vision/computer-vision.webp" alt="" fill sizes="(min-width: 1024px) 400px, 84vw" className="object-cover object-[50%_58%]" />,
  existing: (
    <div className="absolute inset-x-[9%] top-[13%] overflow-hidden rounded-xl bg-night shadow-[0_18px_40px_-18px_rgb(19_42_62/0.6)]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <span className="font-mono text-[10px] text-white/80">checkout.service.js</span>
        <span className="rounded bg-green/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-green-3">Reviewed</span>
      </div>
      <pre className="px-3 py-2.5 font-mono text-[10px] leading-[1.6]">
        <span className="block bg-red-500/15 text-red-200/90">- const orders = await db.find({`{}`});</span>
        <span className="block bg-green/15 text-green-3">+ const orders = await db.find(filter).limit(50);</span>
        <span className="block text-white/60">  return orders.map(toDto);</span>
      </pre>
      <div className="flex gap-1.5 border-t border-white/10 px-3 py-2">
        {["Audit", "Fix", "Speed up", "Support"].map((t) => (
          <span key={t} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/70">
            {t}
          </span>
        ))}
      </div>
    </div>
  ),
  backend: (
    <div className="absolute inset-x-[9%] top-[13%] overflow-hidden rounded-xl bg-night shadow-[0_18px_40px_-18px_rgb(19_42_62/0.6)]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <span className="font-mono text-[10px] text-white/80">
          <span className="font-semibold text-green">POST</span> /api/v1/auth/verify-otp
        </span>
        <span className="rounded bg-green/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-green-3">200 OK</span>
      </div>
      <pre className="px-3 py-2.5 font-mono text-[10px] leading-[1.55] text-white/75">
{`{
  "user": { "id": "u_82f1", "role": "admin" },
  "token": "eyJhbGciOi…",
  "expiresIn": 3600
}`}
      </pre>
      <div className="flex gap-1.5 border-t border-white/10 px-3 py-2">
        {["JWT", "OAuth", "Socket.io", "Cron"].map((t) => (
          <span key={t} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/70">
            {t}
          </span>
        ))}
      </div>
    </div>
  ),
};

/* ------------------------------------------------------------------ */

export default function Services() {
  // every service has a card illustration; the full detail for each is on /services/<key>
  const cards = services.filter((s) => visuals[s.key]);
  return (
    <section id="services" className="section bg-mist">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">Services</p>
            <h2 className="h2 mt-4">What I can build for you.</h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <p className="lead max-w-md lg:text-right">
              Web, mobile, AI and computer vision, often in one engagement, delivered by one developer who owns the whole stack.
            </p>
            <Link href="/services" className="link inline-flex items-center gap-1.5">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <ul className="no-scrollbar relative -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-14 lg:grid-cols-3">
          {cards.map((s) => (
            <li key={s.key} className="w-[84%] shrink-0 snap-start sm:w-auto">
              <article className="card card-hover group flex h-full flex-col overflow-hidden">
                <div
                  aria-hidden
                  className="relative h-[200px] overflow-hidden"
                  style={{ background: "linear-gradient(180deg, #eef2f6 0%, #e1e8ef 100%)" }}
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">{visuals[s.key]}</div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy">
                    <span className="size-1.5 rounded-full bg-green" />
                    {s.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.pitch}</p>
                  <ul className="mt-5 space-y-2 border-t border-rule pt-5">
                    {s.gets.map((g) => (
                      <li key={g} className="flex gap-2 text-sm text-ink-2">
                        <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-green-2" />
                        {g}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.key}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy hover:text-green-ink">
                    Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                    <span className="sr-only"> about {s.title}</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
