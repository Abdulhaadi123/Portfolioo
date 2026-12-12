import Image from "next/image";
import Link from "next/link";

export const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

/**
 * Screenshot in a clean browser frame. `href` makes it a link: internal paths use the Next router,
 * `external` opens a new tab. Without `href` it is a plain figure.
 * Decorative twin of a text link, so a linked shot is hidden from assistive tech.
 */
export default function BrowserShot({ c, sizes, href, external = false, priority = false }) {
  // a project without a live website (c.link is empty) gets the image without the browser bar
  const frame = (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[inset_0_0_0_1px_var(--color-rule),var(--shadow-soft)] transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_1px_var(--color-rule-2),var(--shadow-lift)]">
      {c.link && (
        <div className="flex items-center gap-3 border-b border-rule bg-mist/70 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rule-2" />
            <span className="size-2.5 rounded-full bg-rule-2" />
            <span className="size-2.5 rounded-full bg-rule-2" />
          </span>
          <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-xs text-muted shadow-[inset_0_0_0_1px_var(--color-rule)]">
            {hostOf(c.link)}
          </span>
          <span className="w-[42px]" />
        </div>
      )}
      <Image
        src={c.image}
        alt={href ? "" : c.imageAlt ?? `${c.title} website home page`}
        width={c.w}
        height={c.h}
        sizes={sizes}
        priority={priority}
        className="block aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.012]"
      />
    </div>
  );

  if (!href) return <div className="group block">{frame}</div>;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="group block">
        {frame}
      </a>
    );
  }
  return (
    <Link href={href} tabIndex={-1} aria-hidden className="group block">
      {frame}
    </Link>
  );
}
