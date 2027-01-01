"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Project, ProjectCard } from "@/data/projects";

type CaseStudy = NonNullable<Project["caseStudy"]>;

/** A project plus whether its demo video file is actually there yet. */
export type GalleryProject = Project & { hasVideo: boolean };

/**
 * The popup's chestnut frame: four flat planks, mitred at the corners, each a
 * slightly different brown. --f is the plank width.
 */
const PLANKS = [
  {
    side: "top",
    className: "inset-x-0 top-0 h-(--f) bg-[#4d2f25]",
    clipPath: "polygon(0 0, 100% 0, calc(100% - var(--f)) 100%, var(--f) 100%)",
    grain: "url(/art/wood-grain.svg) 0 0 / auto 100% repeat-x",
  },
  {
    side: "right",
    className: "inset-y-0 right-0 w-(--f) bg-[#442920]",
    clipPath: "polygon(100% 0, 100% 100%, 0 calc(100% - var(--f)), 0 var(--f))",
    grain: "url(/art/wood-grain-upright.svg) 0 35vh / 100% auto repeat-y",
  },
  {
    side: "bottom",
    className: "inset-x-0 bottom-0 h-(--f) bg-[#4d2f25]",
    clipPath: "polygon(var(--f) 0, calc(100% - var(--f)) 0, 100% 100%, 0 100%)",
    grain: "url(/art/wood-grain.svg) 40vw 0 / auto 100% repeat-x",
  },
  {
    side: "left",
    className: "inset-y-0 left-0 w-(--f) bg-[#442920]",
    clipPath: "polygon(0 0, 100% var(--f), 100% calc(100% - var(--f)), 0 100%)",
    grain: "url(/art/wood-grain-upright.svg) 0 0 / 100% auto repeat-y",
  },
];

/**
 * Which popup is open lives in the URL hash (/projects#homebuddy), so other
 * pages can link straight to a project and the link can be shared.
 */
const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const getHash = () => decodeURIComponent(window.location.hash.slice(1));
const setHash = (id: string | null) => {
  const { pathname, search } = window.location;
  window.history.replaceState(
    null,
    "",
    pathname + search + (id ? `#${id}` : ""),
  );
  window.dispatchEvent(new Event("hashchange"));
};

/**
 * Marks each card in the list with the side of the screen it is off
 * (data-offscreen="above" | "below"), so CSS can slide it in from there every
 * time it scrolls into view. Without JS the cards are simply visible.
 */
function useScrollReveal() {
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, intersectionRatio, boundingClientRect } of entries) {
          const card = target as HTMLElement;
          if (!isIntersecting) {
            card.dataset.offscreen = boundingClientRect.top > 0 ? "below" : "above";
          } else if (intersectionRatio >= 0.15) {
            delete card.dataset.offscreen;
          }
        }
      },
      { threshold: [0, 0.15] },
    );
    for (const card of list.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return listRef;
}

export default function ProjectGallery({
  projects,
}: {
  projects: GalleryProject[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useScrollReveal();
  const hash = useSyncExternalStore(subscribeToHash, getHash, () => "");
  const found = projects.findIndex((p) => p.slug === hash);
  const open = found !== -1 ? found : null;
  const close = () => setHash(null);
  const project = open !== null ? projects[open] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      {/* Two staggered columns, each card placed by cardPosition; a
          single column below lg. */}
      <ul
        ref={listRef}
        className="relative flex flex-col gap-10 px-4 pt-10 lg:static lg:block lg:p-0"
      >
        {projects.filter((p) => p.card).map(
          (p, i) =>
            p.card && (
              <li
                key={p.slug}
                className={CARD_CLASS}
                style={cardPosition(i)}
              >
                <div className="scroll-reveal">
                  <button
                    type="button"
                    aria-label={`Open ${p.title}: ${p.card.question}`}
                    aria-haspopup="dialog"
                    onClick={() => setHash(p.slug)}
                    className="group block w-full cursor-pointer text-left transition-transform duration-200 hover:-translate-y-1"
                  >
                    <CardFace
                      card={p.card}
                      onDark={i >= FIRST_DARK_CARD}
                      original={p.chartImages}
                    />
                  </button>
                </div>
              </li>
            ),
        )}
      </ul>

      {/* The dialog itself is the full-screen scroll area; clicking it
          (anywhere outside the popup) closes it, as does Escape. */}
      <dialog
        ref={dialogRef}
        aria-label={project?.title}
        onClose={() => close()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent px-4 py-8 backdrop:bg-black/50 md:py-12"
      >
        {open !== null && project && (
          <div
            className="animate-popup-in relative mx-auto flex w-full max-w-[1191px] bg-[#442920] p-(--f) [--f:clamp(16px,3.2vw,40px)]"
          >
            {PLANKS.map((p) => (
              <span
                key={p.side}
                aria-hidden
                className={`absolute ${p.className}`}
                style={{ clipPath: p.clipPath }}
              >
                <span className="absolute inset-0" style={{ background: p.grain }} />
              </span>
            ))}
            <div className="relative min-w-0 flex-1 bg-mist">
              <ProjectDetails project={project} />
              <button
                type="button"
                aria-label="Close"
                onClick={() => close()}
                className="absolute top-2 right-2 md:top-4 md:right-5 flex size-10 cursor-pointer items-center justify-center rounded-full text-[28px] leading-none text-black/70 transition-colors hover:bg-black/10"
              >
                <span aria-hidden>×</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

const CARD_CLASS =
  "lg:absolute lg:top-[calc(var(--y)*var(--u))] lg:left-[calc(var(--x)*var(--u))] lg:w-[calc(700*var(--u))]";

/** From this card down, captions sit on the dark part of the background. */
const FIRST_DARK_CARD = 2;

/**
 * Slot for the nth card, in design px: right, left, right… with each card the
 * same step below the last. The 700-wide cards leave equal thirds of the
 * 1512 canvas as the outer margins and the gap between columns.
 */
const cardPosition = (n: number) =>
  ({
    "--x": n % 2 === 0 ? 774.67 : 37.33,
    "--y": 361 + n * 403,
  }) as React.CSSProperties;

/** Cover image with the question it answers and how underneath. */
function CardFace({
  card,
  onDark,
  original,
}: {
  card: ProjectCard;
  onDark: boolean;
  original?: boolean;
}) {
  return (
    <>
      <span className="relative block aspect-[700/469] overflow-hidden bg-white">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          unoptimized={original}
          className={`object-cover ${card.position ?? ""}`}
        />
      </span>
      <span
        className={`mt-2 flex items-start justify-between gap-4 text-[14px] leading-normal lg:text-[15px] ${
          onDark ? "text-mist" : "text-black"
        }`}
      >
        <span className="font-display decoration-2 underline-offset-4 group-hover:underline">
          {card.question}
        </span>
        <span className="text-right">{card.method}</span>
      </span>
    </>
  );
}

/** Title and the line under it, at the top of every popup. */
function DetailsHeading({ project: p }: { project: GalleryProject }) {
  return (
    <>
      <h2 className="pr-10 text-balance font-display text-[clamp(32px,5vw,64px)] leading-none text-black">
        {p.title}
      </h2>
      {p.tagline && (
        <p className="mt-3 font-sans text-[clamp(18px,2vw,24px)] leading-snug text-black">
          {p.tagline}
        </p>
      )}
    </>
  );
}

/** The demo video, or the project image (with a note if a video is due). */
function DemoVideo({
  project: p,
  className = "",
}: {
  project: GalleryProject;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-video overflow-hidden ${
        p.video ? "bg-black" : "bg-white"
      } ${className}`}
    >
      {p.video && p.hasVideo ? (
        <video
          src={p.video}
          poster={p.image}
          controls
          playsInline
          preload="metadata"
          aria-label={`${p.title} demo video`}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <>
          <Image
            src={p.image}
            alt={p.alt}
            fill
            sizes="(min-width: 1191px) 1005px, 90vw"
            unoptimized={p.chartImages}
            className={`${
              p.fit === "contain" ? "object-contain" : "object-cover object-top"
            } ${p.video ? "opacity-40" : ""}`}
          />
          {p.video && (
            <p className="absolute inset-0 flex items-center justify-center font-display text-[clamp(20px,3vw,36px)] text-white">
              demo video coming soon!
            </p>
          )}
        </>
      )}
    </div>
  );
}

function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[18px] leading-normal text-forest underline decoration-2 underline-offset-4 hover:opacity-70"
          >
            {l.label} →
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Row of logo tiles for the tools a project used; hovering one names it. */
function TechIcons({ tech, label }: { tech: Project["tech"]; label: string }) {
  // Logos first, then the tools that only have a name.
  const ordered = [...tech.filter((t) => t.icon), ...tech.filter((t) => !t.icon)];
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2.5">
      {ordered.map((t) => (
        <li
          key={t.name}
          className={`group relative flex h-11 items-center justify-center bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_3px_8px_rgba(0,0,0,0.08)] ring-1 ring-black/5 ${
            t.icon ? "w-11" : "px-3 text-[15px]"
          }`}
        >
          {t.icon ? (
            <>
              <Image
                src={t.icon}
                alt={t.name}
                width={26}
                height={26}
                className="size-[26px] object-contain"
                unoptimized
              />
              <span
                aria-hidden
                className="pointer-events-none absolute top-full left-1/2 z-10 mt-1 -translate-x-1/2 bg-mist px-1 font-sans text-[13px] leading-tight whitespace-nowrap text-black opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              >
                {t.name}
              </span>
            </>
          ) : (
            t.name
          )}
        </li>
      ))}
    </ul>
  );
}

/** Panel at the top of every popup: role, type, year and award, tools and links. */
function AtAGlance({ project: p }: { project: GalleryProject }) {
  return (
    <div className="mt-6 bg-white/60 p-5 ring-1 ring-black/5 md:mt-8 md:p-6">
      {p.facts && (
        <dl
          className={`mb-5 grid gap-x-8 gap-y-3 border-b border-black/10 pb-5 text-[15px] leading-snug ${
            p.facts.length > 3 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
          }`}
        >
          {p.facts.map((row) => (
            <div key={row.label}>
              <dt className="font-mono text-[13px] text-black/70 lowercase">
                {row.label}
              </dt>
              <dd className="mt-0.5">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <TechIcons tech={p.tech} label="Tools" />
        <ProjectLinks links={p.links} />
      </div>
    </div>
  );
}

/** The project's extra images: two per row, stacked on small screens. */
function Figures({
  project: p,
  figures,
}: {
  project: GalleryProject;
  figures: NonNullable<Project["figures"]>;
}) {
  const ratio = (f: (typeof figures)[number]) => f.width / f.height;
  const rows = figures.flatMap((_, i) =>
    i % 2 === 0 ? [figures.slice(i, i + 2)] : [],
  );
  return (
    <div className="mt-8 space-y-5 md:mt-10">
      {rows.map((row) => (
        <div
          key={row[0].src}
          className="flex flex-col gap-5 md:flex-row md:items-start"
        >
          {row.map((fig) => (
            <div
              key={fig.src}
              // Sharing the row in proportion to each image's shape makes the
              // pair the same height; otherwise they share it equally.
              style={
                {
                  "--grow": p.matchFigureHeights ? ratio(fig) : 1,
                } as React.CSSProperties
              }
              className="md:min-w-0 md:flex-[var(--grow)_1_0%]"
            >
              <Image
                src={fig.src}
                alt={fig.alt}
                width={fig.width}
                height={fig.height}
                sizes="(min-width: 1191px) 560px, (min-width: 768px) 48vw, 90vw"
                unoptimized={p.chartImages}
                // Charts all get the first one's shape, so the grid lines up;
                // any spare room is white, like their own background.
                style={
                  p.chartImages ? { aspectRatio: ratio(figures[0]) } : undefined
                }
                className="h-auto w-full bg-white object-contain object-left-top"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ProjectDetails({ project: p }: { project: GalleryProject }) {
  if (p.caseStudy) return <CaseStudyDetails project={p} cs={p.caseStudy} />;

  return (
    <article className="px-5 pt-14 pb-8 text-black md:px-14 md:pt-12 md:pb-14">
      <DetailsHeading project={p} />

      <AtAGlance project={p} />

      <DemoVideo project={p} className="mt-6 md:mt-8" />

      <div className="mt-6 max-w-[75ch] space-y-4 text-[17px] leading-relaxed md:mt-8">
        {p.description.map((para) => (
          <p key={para}>{para}</p>
        ))}
        {p.stack && (
          <>
            <h3 className="pt-2 font-display text-[20px] leading-tight text-forest">
              Technical stack
            </h3>
            <ul className="list-disc space-y-1 pl-5">
              {p.stack.map((t) => (
                <li key={t.name}>
                  <strong className="font-semibold">{t.name}:</strong> {t.use}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {p.figures && <Figures project={p} figures={p.figures} />}
    </article>
  );
}

/** Section heading inside a case study popup. */
function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3
      id={id}
      className="font-display text-[clamp(24px,3vw,36px)] leading-tight text-forest"
    >
      {children}
    </h3>
  );
}

/**
 * Popup for a deck-led case study: a short write-up, the slides stacked one
 * per row, then the demo video.
 */
function CaseStudyDetails({
  project: p,
  cs,
}: {
  project: GalleryProject;
  cs: CaseStudy;
}) {
  const id = (s: string) => `${p.slug}-${s}`;
  return (
    <article className="px-5 pt-14 pb-8 text-black md:px-14 md:pt-12 md:pb-14">
      <DetailsHeading project={p} />

      <AtAGlance project={p} />

      <section
        aria-labelledby={id("contribution")}
        className="mt-8 max-w-[75ch] text-[17px] leading-relaxed md:mt-10"
      >
        <SectionHeading id={id("contribution")}>My contribution</SectionHeading>
        <p className="mt-2">{cs.contribution}</p>
      </section>

      {/* The deck */}
      <section aria-labelledby={id("deck")} className="mt-10 md:mt-14">
        <SectionHeading id={id("deck")}>The case study deck</SectionHeading>
        <ol className="mt-4 space-y-4 md:space-y-6">
          {cs.slides.map((s, i) => (
            <li key={s.src}>
              <Image
                src={s.src}
                alt={s.alt}
                width={cs.slideWidth}
                height={cs.slideHeight}
                loading={i < 2 ? "eager" : "lazy"}
                sizes="(min-width: 1191px) 1005px, 90vw"
                className="h-auto w-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_3px_8px_rgba(0,0,0,0.08)]"
              />
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <a
            href={cs.deckPdf}
            download
            className="text-[18px] leading-normal text-forest underline decoration-2 underline-offset-4 hover:opacity-70"
          >
            Download the deck (PDF) →
          </a>
        </p>
      </section>

      {/* Demo video */}
      <section aria-labelledby={id("demo")} className="mt-10 md:mt-14">
        <SectionHeading id={id("demo")}>Demo video</SectionHeading>
        <figure className="mt-4">
          <DemoVideo project={p} />
          <figcaption className="mt-3 text-[15px] text-black/70">
            {cs.videoCaption}
          </figcaption>
        </figure>
      </section>
    </article>
  );
}
