"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import SiteNav from "@/components/SiteNav";
import { PROJECTS } from "@/data/projects";

type Love = {
  /** Text on the button. */
  button: string;
  /** The big word after "Caitlin Lim loves". */
  word: string;
  /** Colour, tracking and nudge (design px from centre) of the big word. */
  wordClass: string;
  /** Colours of the button while selected. */
  buttonClass: string;
  /** The same pair as CSS colours, for buttons further down the page. */
  accent: string;
  onAccent: string;
  /** Featured project: a slug from src/data/projects.ts. */
  slug: string;
};

const LOVES: Love[] = [
  {
    button: "numbers",
    word: "numbers",
    wordClass: "text-navy tracking-[0.06em]",
    buttonClass: "bg-navy text-mist",
    accent: "var(--color-navy)",
    onAccent: "var(--color-mist)",
    slug: "pwhl-vs-nhl",
  },
  {
    button: "design",
    word: "designing",
    wordClass: "text-forest lg:pl-[calc(28*var(--u))]",
    buttonClass: "bg-forest text-mist",
    accent: "var(--color-forest)",
    onAccent: "var(--color-mist)",
    slug: "boxtalgia",
  },
  {
    button: "creating",
    word: "creating",
    wordClass: "text-rose tracking-[0.06em]",
    buttonClass: "bg-rose text-black",
    accent: "var(--color-rose)",
    onAccent: "black",
    slug: "uw-hiring-radar",
  },
];

const FEATURED = LOVES.map(
  (l) => PROJECTS.find((p) => p.slug === l.slug)!.card!,
);

/**
 * The home page: a 1512×982 canvas from the design, sized by --u (see
 * .hero-canvas) so it fits one screen. Below lg it stacks into a column.
 * The rest of the page comes in as children, so it can use the selected
 * word's colours through --accent and --on-accent.
 */
export default function HomeHero({ children }: { children?: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const love = LOVES[selected];
  const card = FEATURED[selected];

  return (
    <div
      style={
        {
          "--accent": love.accent,
          "--on-accent": love.onAccent,
        } as CSSProperties
      }
    >
      <section
        aria-label="Introduction"
        className="hero-canvas @container relative overflow-clip bg-mist text-black"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
        <img
          src="/art/mountains.svg"
          alt=""
          className="pointer-events-none absolute top-[calc(100%-613*var(--m))] left-[calc(-151*var(--mx))] block h-[calc(1046*var(--m))] w-[calc(1934*var(--mx))] max-w-none"
        />

        <div className="relative mx-auto flex flex-col px-4 pt-24 pb-10 lg:h-[calc(982*var(--u))] lg:w-[calc(1512*var(--u))] lg:p-0">
          <SiteNav />

          <h1>
            <span className="text-[12cqw] leading-none lg:absolute lg:top-[calc(76*var(--u))] lg:left-[calc(104*var(--u))] lg:text-[length:calc(96*var(--u))] lg:leading-normal">
              Caitlin Lim
            </span>{" "}
            <span className="ml-[2cqw] font-hand text-[12cqw] leading-none lg:ml-0 lg:absolute lg:top-[calc(83*var(--u))] lg:left-[calc(598*var(--u))] lg:text-[length:calc(96*var(--u))] lg:leading-normal">
              loves
            </span>{" "}
            <span className="block lg:absolute lg:inset-x-0 lg:top-[calc(165*var(--u))] lg:text-center">
              <span
                key={love.word}
                className={`animate-word-in block font-display text-[14.2cqw] leading-[1.2] whitespace-nowrap uppercase lg:text-[length:calc(215*var(--u))] lg:leading-[calc(234*var(--u))] ${love.wordClass}`}
              >
                {love.word}
              </span>
            </span>
          </h1>

          <div className="mt-4 lg:absolute lg:top-[calc(795*var(--u))] lg:left-[calc(104*var(--u))] lg:mt-0">
            <p className="font-display text-[clamp(14px,4.2cqw,24px)] leading-normal lg:text-[length:calc(24*var(--u))]">
              systems design engineering @ uWaterloo
            </p>
            <p className="mt-1 text-[clamp(14px,4.2cqw,24px)] leading-normal lg:mt-[calc(19*var(--u))] lg:text-[length:calc(24*var(--u))]">
              seeking spring 2027 co-ops
            </p>
            <div
              role="group"
              aria-label="What Caitlin loves"
              className="mt-4 flex gap-3 lg:mt-[calc(19*var(--u))] lg:gap-[calc(43*var(--u))]"
            >
              {LOVES.map((l, i) => (
                <button
                  key={l.word}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`h-11 flex-1 cursor-pointer border border-ink text-[16px] transition-colors lg:h-[calc(56*var(--u))] lg:w-[calc(133*var(--u))] lg:flex-none lg:text-[length:max(calc(18*var(--u)),13px)] ${
                    i === selected ? l.buttonClass : "bg-mist hover:bg-white"
                  }`}
                >
                  {l.button}
                </button>
              ))}
            </div>
          </div>

          <Link
            href={`/projects#${love.slug}`}
            className="group mt-8 block lg:absolute lg:top-[calc(450*var(--u))] lg:left-[calc(722*var(--u))] lg:mt-0 lg:w-[calc(700*var(--u))]"
          >
            {/* All three stay mounted so switching never waits on a download. */}
            <span className="relative block aspect-[700/469] overflow-hidden bg-white">
              {FEATURED.map((c, i) => (
                <Image
                  key={c.image}
                  src={c.image}
                  alt={i === selected ? c.alt : ""}
                  aria-hidden={i !== selected}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 47vw, 100vw"
                  className={`object-cover transition-opacity duration-300 ${c.position ?? ""} ${
                    i === selected ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </span>
            <span className="mt-2 flex items-start justify-between gap-4 text-[14px] leading-normal lg:mt-[calc(13*var(--u))] lg:text-[length:max(calc(16*var(--u)),12px)]">
              <span className="font-display decoration-2 underline-offset-4 group-hover:underline">
                {card.question}
              </span>
              <span className="text-right">{card.method}</span>
            </span>
          </Link>
        </div>
      </section>
      {children}
    </div>
  );
}
