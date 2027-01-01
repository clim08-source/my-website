"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import HomeFigures from "@/components/HomeFigures";
import Polaroid from "@/components/Polaroid";
import SiteNav from "@/components/SiteNav";
import { BUTTON, FILLED_ACCENT, OUTLINE } from "@/components/button";
import { PROJECTS } from "@/data/projects";

type Love = {
  /** Text on the button. */
  button: string;
  /** The big word after "Caitlin Lim loves". */
  word: string;
  /**
   * Colour and fit of the big word. The tracking makes every word 1304 design
   * px wide, so it is centred when it starts at 104; the negative margin takes
   * off the blank space before its first letter. That width is 6.065em, which
   * fills the column on small screens.
   */
  wordClass: string;
  /** Colours of the selected button, and of buttons further down the page. */
  accent: string;
  onAccent: string;
  /** Featured project: a slug from src/data/projects.ts. */
  slug: string;
};

const LOVES: Love[] = [
  {
    button: "numbers",
    word: "numbers",
    wordClass: "text-navy -ml-[0.074em] tracking-[0.0942em]",
    accent: "var(--color-navy)",
    onAccent: "var(--color-mist)",
    slug: "pwhl-vs-nhl",
  },
  {
    button: "design",
    word: "designing",
    wordClass: "text-forest -ml-[0.074em] tracking-[-0.0162em]",
    accent: "var(--color-forest)",
    onAccent: "var(--color-mist)",
    slug: "boxtalgia",
  },
  {
    button: "creating",
    word: "creating",
    wordClass: "text-rose -ml-[0.045em] tracking-[0.0584em]",
    accent: "var(--color-rose)",
    onAccent: "black",
    slug: "uw-hiring-radar",
  },
];

const FEATURED = LOVES.map((l) => PROJECTS.find((p) => p.slug === l.slug)!);

/** Places in the pile of polaroids: on top, then peeking out to each side. */
const PILE = [
  "z-20 -rotate-2",
  "z-10 translate-x-[9%] rotate-6 scale-95 lg:translate-x-[27%]",
  "z-0 -translate-x-[9%] -rotate-[8deg] scale-95 lg:-translate-x-[27%]",
];

/**
 * The home page: a 1512×982 canvas from the design, sized by --u (see
 * .hero-canvas) so it fits one screen. Below lg it stacks into a column.
 * The rest of the page comes in as children, so it can use the selected
 * word's colours through --accent and --on-accent.
 */
export default function HomeHero({ children }: { children?: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const love = LOVES[selected];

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

        <SiteNav />

        <div className="relative mx-auto flex flex-col px-4 pt-24 pb-10 lg:h-[calc(982*var(--u))] lg:w-[calc(1512*var(--u))] lg:p-0">
          <h1>
            <span data-solid className="-ml-[0.0514em] text-[12cqw] leading-none lg:absolute lg:top-[calc(76*var(--u))] lg:left-[calc(104*var(--u))] lg:text-[length:calc(96*var(--u))] lg:leading-normal">
              Caitlin Lim
            </span>{" "}
            <span data-solid className="ml-[2cqw] font-hand text-[12cqw] leading-none lg:ml-0 lg:absolute lg:top-[calc(83*var(--u))] lg:left-[calc(598*var(--u))] lg:text-[length:calc(96*var(--u))] lg:leading-normal">
              loves
            </span>{" "}
            <span data-solid className="block lg:absolute lg:top-[calc(165*var(--u))] lg:left-[calc(104*var(--u))]">
              <span
                key={love.word}
                className={`animate-word-in block font-display text-[length:calc((100cqw-2rem)/6.065)] leading-[1.2] whitespace-nowrap uppercase lg:text-[length:calc(215*var(--u))] lg:leading-[calc(234*var(--u))] ${love.wordClass}`}
              >
                {love.word}
              </span>
            </span>
          </h1>

          <div data-solid className="mt-4 lg:absolute lg:top-[calc(822*var(--u))] lg:left-[calc(104*var(--u))] lg:mt-0">
            <p className="font-display text-[clamp(14px,4.2cqw,24px)] leading-normal lg:text-[length:calc(21.5*var(--u))] lg:leading-[calc(32*var(--u))]">
              systems design engineering @ uWaterloo
            </p>
            <p className="mt-1 text-[clamp(14px,4.2cqw,24px)] leading-normal lg:mt-[calc(4*var(--u))] lg:text-[length:calc(24*var(--u))] lg:leading-[calc(26*var(--u))]">
              seeking spring 2027 co-ops
            </p>
            <div
              role="group"
              aria-label="What Caitlin loves"
              className="mt-4 flex gap-3 lg:mt-[calc(19*var(--u))] lg:w-[calc(485*var(--u))] lg:justify-between lg:gap-0"
            >
              {LOVES.map((l, i) => (
                <button
                  key={l.word}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`${BUTTON} max-lg:flex-1 max-lg:px-2 lg:w-[calc(133*var(--u))] lg:px-0 ${
                    i === selected ? FILLED_ACCENT : OUTLINE
                  }`}
                >
                  {l.button}
                </button>
              ))}
            </div>
          </div>

          <Link
            data-solid
            href={`/projects#${love.slug}`}
            className="group mt-10 grid justify-items-center lg:absolute lg:top-[calc(395*var(--u))] lg:left-[calc(722*var(--u))] lg:mt-0 lg:w-[calc(700*var(--u))]"
          >
            {/* All three stay mounted, so picking a word only reshuffles them. */}
            {FEATURED.map((p, i) => (
              <span
                key={p.slug}
                aria-hidden={i !== selected}
                className={`@container col-start-1 row-start-1 block w-[84%] transition-transform duration-300 lg:w-[calc(460*var(--u))] ${
                  PILE[(i - selected + PILE.length) % PILE.length]
                }`}
              >
                <Polaroid project={p} card={p.card!} eager />
              </span>
            ))}
          </Link>
        </div>
        <HomeFigures />
      </section>
      {children}
    </div>
  );
}
