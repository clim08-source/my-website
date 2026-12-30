import Link from "next/link";

const NAV_LINKS = [
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "about me", href: "/about" },
];

/** Star logo and page links, laid over the top of every page's canvas. */
export default function SiteNav({
  className = "text-black",
}: {
  className?: string;
}) {
  return (
    <header
      className={`absolute inset-x-0 top-0 z-20 flex items-start justify-between pt-4 pr-4 pl-3 lg:pt-[calc(24*var(--u))] lg:pr-[calc(60*var(--u))] lg:pl-[calc(34*var(--u))] ${className}`}
    >
      <Link
        href="/"
        aria-label="Caitlin Lim — home"
        className="block aspect-[70.36/62.59] w-11 transition-transform duration-200 hover:-rotate-12 hover:scale-105 lg:w-[max(calc(70.36*var(--u)),44px)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
        <img src="/art/star.svg" alt="" className="block size-full" />
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-4 text-[15px] leading-normal lg:gap-[calc(36*var(--u))] lg:pt-[calc(25*var(--u))] lg:text-[length:max(calc(24*var(--u)),16px)]">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block py-2 decoration-2 underline-offset-4 hover:underline lg:py-0"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
