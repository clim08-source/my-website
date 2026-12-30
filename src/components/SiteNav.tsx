import Image from "next/image";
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

/** Logo and page links, laid over the top of every page's canvas. */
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
        className="block w-16 shrink-0 transition-transform duration-200 hover:-rotate-3 hover:scale-105 lg:-mt-[calc(12*var(--u))] lg:-ml-[calc(8*var(--u))] lg:w-[calc(100*var(--u))]"
      >
        <Image
          src="/home/logo.png"
          alt=""
          width={480}
          height={333}
          loading="eager"
          sizes="(min-width: 1024px) 7vw, 64px"
          className="h-auto w-full"
        />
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
