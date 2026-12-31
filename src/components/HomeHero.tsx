"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import SiteNav from "@/components/SiteNav";
import { BUTTON, FILLED_ACCENT, OUTLINE } from "@/components/button";
import { PROJECTS } from "@/data/projects";

type Love = {
  /** Text on the button. */
  button: string;
  /** The big word after "Caitlin Lim loves". */
  word: string;
  /** Colour, tracking and nudge (design px from centre) of the big word. */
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
    wordClass: "text-navy tracking-[0.06em]",
    accent: "var(--color-navy)",
    onAccent: "var(--color-mist)",
    slug: "pwhl-vs-nhl",
  },
  {
    button: "design",
    word: "designing",
    wordClass: "text-forest lg:pl-[calc(28*var(--u))]",
    accent: "var(--color-forest)",
    onAccent: "var(--color-mist)",
    slug: "boxtalgia",
  },
  {
    button: "creating",
    word: "creating",
    wordClass: "text-rose tracking-[0.06em]",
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
              className="mt-4 flex gap-3 lg:mt-[calc(19*var(--u))] lg:gap-[calc(16*var(--u))]"
            >
              {LOVES.map((l, i) => (
                <button
                  key={l.word}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`${BUTTON} max-lg:flex-1 max-lg:px-2 ${
                    i === selected ? FILLED_ACCENT : OUTLINE
                  }`}
                >
                  {l.button}
                </button>
              ))}
            </div>
          </div>

          <Link
            href={`/projects#${love.slug}`}
            className="group mt-8 block border border-ink bg-paper p-3 shadow-card transition-transform duration-200 hover:-translate-y-1 lg:absolute lg:top-[calc(424*var(--u))] lg:left-[calc(708*var(--u))] lg:mt-0 lg:w-[calc(700*var(--u))] lg:p-[calc(20*var(--u))]"
          >
            {/* All three stay mounted so switching never waits on a download. */}
            <span className="relative block aspect-[660/447] overflow-hidden">
              {FEATURED.map((c, i) => (
                <span
                  key={c.image}
                  aria-hidden={i !== selected}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    i === selected ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {LOVES[i].slug === "pwhl-vs-nhl" ? (
                    <ShotMaps alt={c.alt} />
                  ) : (
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 44vw, 100vw"
                      className={`object-cover ${c.position ?? ""}`}
                    />
                  )}
                </span>
              ))}
            </span>
            <span className="mt-3 flex items-start justify-between gap-4 border-t border-ink/20 pt-3 text-[14px] leading-normal lg:mt-[calc(16*var(--u))] lg:pt-[calc(12*var(--u))] lg:text-[length:max(calc(16*var(--u)),12px)]">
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

/**
 * The PWHL chart set into the card: its title is real text, and multiply
 * drops the image's white background so the chart sits on the card itself.
 */
function ShotMaps({ alt }: { alt: string }) {
  return (
    <span className="flex h-full flex-col">
      <span className="font-display text-[3.6cqw] leading-tight lg:text-[length:calc(22*var(--u))]">
        Shot locations, PWHL vs NHL
      </span>
      <span className="mt-[0.4cqw] mb-[1.6cqw] text-[2.5cqw] leading-tight lg:mt-[calc(3*var(--u))] lg:mb-[calc(10*var(--u))] lg:text-[length:calc(14*var(--u))]">
        Share of each league’s shots taken from each spot (darkest = 3% or
        more)
      </span>
      <span className="relative block min-h-0 flex-1">
        <Image
          src="/home/pwhl-shot-maps.png"
          alt={alt}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 44vw, 90vw"
          className="object-contain object-top mix-blend-multiply"
        />
      </span>
    </span>
  );
}
