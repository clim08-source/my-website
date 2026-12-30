"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Project, ProjectCard } from "@/data/projects";

type CaseStudy = NonNullable<Project["caseStudy"]>;

/** A project plus whether its demo video file is actually there yet. */
export type GalleryProject = Project & { hasVideo: boolean };

/** Popup frame colours, cycled through in project order. */
const FRAME_COLORS = [
  "var(--color-navy)",
  "var(--color-forest)",
  "var(--color-rose)",
];

/** Tile for what's being built right now: nothing to open yet. */
const WORK_IN_PROGRESS: ProjectCard = {
  question: "work in progress",
  method: "work in progress",
  image: "/projects/covers/wip.png",
  alt: "Three caped heroes seen from behind, with the title Dispatch across them",
};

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
        <li className={CARD_CLASS} style={cardPosition(0)}>
          <div className="scroll-reveal">
            <CardFace card={WORK_IN_PROGRESS} />
          </div>
        </li>
        {projects.filter((p) => p.card).map(
          (p, i) =>
            p.card && (
              <li
                key={p.slug}
                className={CARD_CLASS}
                style={cardPosition(i + 1)}
              >
                <div className="scroll-reveal">
                  <button
                    type="button"
                    aria-label={`Open ${p.title}: ${p.card.question}`}
                    aria-haspopup="dialog"
                    onClick={() => setHash(p.slug)}
                    className="group block w-full cursor-pointer text-left transition-transform duration-200 hover:-translate-y-1"
                  >
                    <CardFace card={p.card} />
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
            className="animate-popup-in relative mx-auto flex w-full max-w-[1191px]"
            style={{
              backgroundColor: FRAME_COLORS[open % FRAME_COLORS.length],
              // 32 / 37 / 44 / 37 design px on a 1191px-wide popup
              padding: "2.69% 3.11% 3.69%",
            }}
          >
            <div className="min-w-0 flex-1 bg-mist">
              <ProjectDetails project={project} />
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => close()}
              className="absolute top-5 right-5 md:top-12 md:right-14 flex size-10 cursor-pointer items-center justify-center rounded-full text-[28px] leading-none text-black/70 transition-colors hover:bg-black/10"
            >
              <span aria-hidden>×</span>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

const CARD_CLASS =
  "lg:absolute lg:top-[calc(var(--y)*var(--u))] lg:left-[calc(var(--x)*var(--u))] lg:w-[calc(700*var(--u))]";

/**
 * Slot for the nth card, in design px: right, left, right… with each card the
 * same step below the last. The 700-wide cards leave equal thirds of the
 * 1512 canvas as the outer margins and the gap between columns.
 */
const cardPosition = (n: number) =>
  ({
    "--x": n % 2 === 0 ? 774.67 : 37.33,
    "--y": 443 + n * 403,
  }) as React.CSSProperties;

/** Cover image with the question it answers and how underneath. */
function CardFace({ card }: { card: ProjectCard }) {
  return (
    <>
      <span className="relative block aspect-[700/469] overflow-hidden bg-white">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          sizes="(min-width: 1024px) 47vw, 100vw"
          className={`object-cover ${card.position ?? ""}`}
        />
      </span>
      <span
        className={`mt-2 flex items-start justify-between gap-4 text-[14px] leading-normal lg:mt-[calc(15*var(--u))] lg:text-[length:max(calc(16*var(--u)),12px)] ${
          card.onDark ? "text-mist" : "text-black"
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

/** Title and award line at the top of every popup. */
function DetailsHeading({ project: p }: { project: GalleryProject }) {
  return (
    <>
      <h2 className="pr-10 text-balance font-display text-[clamp(32px,5vw,64px)] leading-none text-forest">
        {p.title}
      </h2>
      {p.award && (
        <p className="mt-2 font-hand text-[clamp(26px,3vw,36px)] leading-none text-black">
          {p.award.label ?? `${p.award.title} — ${p.award.event}`}
        </p>
      )}
      {p.inProgress && (
        <p className="mt-2 font-hand text-[clamp(26px,3vw,36px)] leading-none text-black">
          in progress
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
            className={`${
              p.fit === "contain" ? "object-contain" : "object-cover object-top"
            } ${p.video ? "opacity-40" : ""}`}
          />
          {p.video && (
            <p className="absolute inset-0 flex items-center justify-center font-hand text-[clamp(28px,5vw,56px)] text-white">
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

/** Row of logo tiles for the tools a project used. */
function TechIcons({ tech, label }: { tech: Project["tech"]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2.5">
      {tech.map((t) => (
        <li
          key={t.name}
          title={t.name}
          className="flex size-11 items-center justify-center bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_3px_8px_rgba(0,0,0,0.08)] ring-1 ring-black/5"
        >
          <Image
            src={t.icon}
            alt={t.name}
            width={26}
            height={26}
            className="size-[26px] object-contain"
            unoptimized
          />
        </li>
      ))}
    </ul>
  );
}

function ProjectDetails({ project: p }: { project: GalleryProject }) {
  if (p.caseStudy) return <CaseStudyDetails project={p} cs={p.caseStudy} />;

  return (
    <article className="px-5 pt-14 pb-8 text-black md:px-14 md:pt-12 md:pb-14">
      <DetailsHeading project={p} />

      <DemoVideo project={p} className="mt-6 md:mt-8" />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 md:mt-8">
        <TechIcons tech={p.tech} label="Built with" />
        <ProjectLinks links={p.links} />
      </div>

      <div className="mt-6 max-w-[75ch] space-y-4 text-[17px] leading-relaxed md:mt-8">
        {p.description.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>

      {p.figures && (
        <div className="mt-8 grid items-start gap-5 md:mt-10 md:grid-cols-2">
          {p.figures.map((fig) => (
            <Image
              key={fig.src}
              src={fig.src}
              alt={fig.alt}
              width={fig.width}
              height={fig.height}
              sizes="(min-width: 1191px) 492px, (min-width: 768px) 42vw, 90vw"
              className="h-auto w-full bg-white"
            />
          ))}
        </div>
      )}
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
 * per row, behind-the-scenes notes, then the demo video.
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

      {/* 1. Write-up */}
      <section aria-labelledby={id("glance")} className="mt-6 md:mt-8">
        <h3 id={id("glance")} className="sr-only">
          At a glance
        </h3>
        <div className="bg-white/60 p-5 ring-1 ring-black/5 md:p-6">
          <dl className="grid gap-x-8 gap-y-3 text-[15px] leading-snug sm:grid-cols-2 lg:grid-cols-3">
            {cs.glance.map((row) => (
              <div key={row.label}>
                <dt className="font-mono text-[13px] text-black/70 lowercase">
                  {row.label}
                </dt>
                <dd className="mt-0.5">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
            <TechIcons tech={p.tech} label="Designed with" />
            <ProjectLinks links={p.links} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby={id("contribution")}
        className="mt-8 max-w-[75ch] text-[17px] leading-relaxed md:mt-10"
      >
        <SectionHeading id={id("contribution")}>My contribution</SectionHeading>
        <p className="mt-2">{cs.contribution}</p>
      </section>

      {/* 2. The deck */}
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

      <section
        aria-labelledby={id("behind")}
        className="mt-10 max-w-[75ch] text-[17px] leading-relaxed md:mt-14"
      >
        <SectionHeading id={id("behind")}>Behind the scenes</SectionHeading>
        <p className="mt-2">{cs.behindTheScenes}</p>
      </section>

      {/* 3. Demo video */}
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
