import Image from "next/image";
import Link from "next/link";
import { NAV_LINK, NAV_TEXT } from "@/components/SiteNav";

const GITHUB_URL = "https://github.com/clim08-source";
export const EMAIL = "c55lim@uwaterloo.ca";
export const LINKEDIN_URL = "https://www.linkedin.com/in/limcaitlin/";
const SOCIALS = [
  { label: "GitHub", icon: "/home/github.svg", href: GITHUB_URL },
  { label: "Email", icon: "/home/email.svg", href: EMAIL && `mailto:${EMAIL}` },
  { label: "LinkedIn", icon: "/home/linkedin.svg", href: LINKEDIN_URL },
].filter((s) => s.href);

const FOOTER_LINKS = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "about me", href: "/about" },
];

export default function SiteFooter({
  className = "bg-mist text-black",
  iconClassName = "",
}: {
  className?: string;
  /** e.g. "invert" to show the black icons on a dark footer. */
  iconClassName?: string;
}) {
  return (
    <footer className={className}>
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between px-4 py-3 md:h-[72px] md:flex-row md:py-0 md:pr-16 md:pl-[54px]">
        <div className="absolute inset-x-4 top-0 h-px bg-current opacity-25 md:inset-x-16" />
        <ul className="flex gap-[10px]">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="flex size-[44px] items-center justify-center rounded-full transition-colors hover:bg-current/10"
              >
                <Image src={s.icon} alt="" width={24} height={24} className={iconClassName} />
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label="Footer">
          <ul className={`flex gap-4 lg:gap-[calc(36*var(--u))] ${NAV_TEXT}`}>
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className={NAV_LINK}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
