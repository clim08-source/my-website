import Link from "next/link";

const NAV_LINKS = [
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "about me", href: "/about" },
];

/** Type size and link style shared with the footer, so both navs match. */
export const NAV_TEXT =
  "text-[15px] leading-normal lg:text-[length:max(calc(24*var(--u)),16px)]";
export const NAV_LINK =
  "block py-2 decoration-2 underline-offset-4 hover:underline";

/** Logo and page links, laid over the top of every page. Sized by .site-nav,
    so it is identical on all of them. */
export default function SiteNav({
  className = "text-black",
  logoClassName = "text-logo-deep",
}: {
  className?: string;
  /** Use "text-logo" on a coloured header. */
  logoClassName?: string;
}) {
  return (
    <header
      className={`site-nav absolute inset-x-0 top-0 z-20 flex items-start justify-between px-4 pt-4 lg:pt-[calc(24*var(--u))] lg:px-[calc(47*var(--u))] ${className}`}
    >
      <Link
        href="/"
        aria-label="Caitlin Lim — home"
        className={`${logoClassName} block shrink-0 font-hand text-[56px] leading-none [-webkit-text-stroke:0.045em_currentColor] [paint-order:stroke_fill] transition-transform duration-200 hover:-rotate-3 hover:scale-105 lg:-mt-[calc(8*var(--u))] lg:text-[length:calc(88*var(--u))]`}
      >
        CL
      </Link>
      <nav aria-label="Main">
        <ul className={`flex gap-4 lg:gap-[calc(36*var(--u))] lg:pt-[calc(25*var(--u))] ${NAV_TEXT}`}>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`${NAV_LINK} lg:py-0`}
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
