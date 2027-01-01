import Image from "next/image";
import type { Project, ProjectCard } from "@/data/projects";

/**
 * A real polaroid, scanned with its photo cut out: the cover image shows
 * through the opening and the caption sits on the paper below. The scan runs on
 * past the card's usual 1644:2000 shape, so a long caption can make it taller.
 * Sized by the nearest @container, which should be its wrapper.
 */
export default function Polaroid({
  project: p,
  card,
  eager = false,
}: {
  project: Project;
  card: ProjectCard;
  /** Load the picture straight away, for polaroids at the top of a page. */
  eager?: boolean;
}) {
  const date = p.facts?.find((f) => f.label === "Year")?.value;
  return (
    <span className="relative block min-h-[calc(100cqw*2000/1644)] overflow-hidden text-black shadow-card">
      <span className="absolute top-[5.45cqw] left-[4.75cqw] block h-[91.9cqw] w-[89.95cqw] bg-white">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 560px, 100vw"
          unoptimized={p.chartImages}
          className={card.polaroidFit ?? `object-cover ${card.position ?? ""}`}
        />
        {/* The photo sits just below the paper, so white pictures still show an edge. */}
        <span className="absolute inset-0 shadow-[inset_0_0_0_2px_rgb(0_0_0/0.22),inset_0_2px_7px_rgb(0_0_0/0.22)]" />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative frame with a see-through opening */}
      <img
        src="/art/polaroid.webp"
        alt=""
        width={1200}
        height={1686}
        className="absolute inset-x-0 top-0 h-auto w-full"
      />
      <span className="relative block px-[5cqw] pt-[100cqw] pb-4 text-[13px] leading-snug lg:pb-3 lg:text-[length:clamp(11px,3.1cqw,15px)]">
        <span className="block font-display text-[15px] decoration-2 lg:text-[length:clamp(11px,3.6cqw,17px)] underline-offset-4 group-hover:underline">
          {card.question}
        </span>
        {/* Small polaroids (the home page in a short window) leave this out. */}
        <span className="mt-1 block lg:@max-[330px]:hidden">{p.tagline}</span>
        <span className="mt-1 block text-black/70">
          <i>{p.title}</i>
          {/* The year alone: "November 2026" becomes "2026". */}
          {date && `, ${date.match(/\d{4}/)?.[0] ?? date}`}
          <span className="lg:@max-[250px]:hidden"> · {card.method}</span>
        </span>
      </span>
    </span>
  );
}
