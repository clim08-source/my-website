"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Hiker = {
  /** Read out in place of the drawing. */
  name: string;
  /** What the speech bubble says. */
  says: string;
  /** Drawing and its size in design px. */
  art: { src: string; w: number; h: number; className?: string }[];
  w: number;
  h: number;
  /** Where the feet are: % across the page, design px down the scene. */
  x: number;
  y: number;
  /** The same on phones: % across, px down. */
  mx: number;
  my: number;
  /** How far up the slope the walk goes, in design px. */
  walk: [dx: number, dy: number];
  /** Seconds for one trip up. */
  pace: number;
  /** Bubble opens to the left of the hiker instead of the right. */
  flip?: boolean;
};

const HIKERS: Hiker[] = [
  {
    name: "Climber",
    says: "Mechanical Subteam Member for Electrium Mobility Design Team",
    art: [{ src: "/about/climber.svg", w: 58, h: 90 }],
    w: 58,
    h: 90,
    x: 22.95,
    y: 348,
    mx: 40,
    my: 165,
    walk: [-18, -60],
    pace: 5,
    flip: true,
  },
  {
    name: "Hiker with a backpack",
    says: "University of Waterloo Analytics Group for Games and Sports",
    art: [{ src: "/about/hiker.svg", w: 50, h: 79 }],
    w: 50,
    h: 79,
    x: 8.6,
    y: 548,
    mx: 26,
    my: 330,
    walk: [22, -62],
    pace: 6,
  },
  {
    name: "Hiker leaning into the hill",
    says: "Surviving first year",
    art: [{ src: "/about/hiker.svg", w: 50, h: 79, className: "rotate-[14.36deg]" }],
    w: 50,
    h: 79,
    x: 33.9,
    y: 655,
    mx: 33,
    my: 470,
    walk: [48, -66],
    pace: 7,
  },
  {
    name: "Hiker walking a dog",
    says: "Badminton Club",
    art: [
      { src: "/about/owner.svg", w: 31, h: 44, className: "absolute top-0 right-0" },
      { src: "/about/dog.svg", w: 33, h: 24, className: "absolute bottom-0 left-0" },
    ],
    w: 49,
    h: 63,
    x: 50.5,
    y: 610,
    mx: 60,
    my: 400,
    walk: [-22, -31],
    pace: 5.5,
  },
  {
    name: "Climber near the peak",
    says: "Crisis Moderator at University of Toronto Model United Nations",
    art: [{ src: "/about/climber-2.svg", w: 47, h: 54, className: "rotate-[-19.35deg]" }],
    w: 47,
    h: 54,
    x: 82,
    y: 165,
    mx: 74,
    my: 130,
    walk: [-12, -40],
    pace: 4.5,
    flip: true,
  },
  {
    name: "Dog",
    says: "More is coming, don’t worry!",
    art: [
      {
        src: "/about/dog.svg",
        w: 33,
        h: 24,
        className: "rotate-[154.03deg] -scale-y-100",
      },
    ],
    w: 33,
    h: 24,
    x: 68.5,
    y: 495,
    mx: 70,
    my: 262,
    walk: [14, -44],
    pace: 4,
    flip: true,
  },
];

/** The hikers on the about page: click one and it says what it's been up to. */
export default function Hikers() {
  const [talking, setTalking] = useState<number | null>(null);

  // Clicking anywhere but a hiker, or pressing Escape, closes the bubble.
  // pointerup rather than click: iOS sends no click for plain backgrounds,
  // and a scroll never ends in one.
  useEffect(() => {
    if (talking === null) return;
    const onPointerUp = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(".hiker button")) setTalking(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTalking(null);
    };
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [talking]);

  return (
    <ul className="relative h-[490px] lg:absolute lg:inset-0 lg:h-auto">
      {HIKERS.map((h, i) => {
        const open = talking === i;
        return (
          <li
            key={h.name}
            className={`absolute top-[calc(var(--my)*1px)] left-[calc(var(--mx)*1%)] lg:top-[calc(var(--y)*var(--u))] lg:left-[calc(var(--x)*1%)] ${open ? "z-20" : "z-10"}`}
            style={
              {
                "--x": h.x,
                "--y": h.y,
                "--mx": h.mx,
                "--my": h.my,
              } as CSSProperties
            }
          >
            {/* Zero-size anchor at the feet; everything hangs off it. */}
            <div
              className="hiker absolute bottom-0 left-0"
              data-talking={open || undefined}
              style={
                {
                  "--dx": `calc(${h.walk[0]} * var(--hiker))`,
                  "--dy": `calc(${h.walk[1]} * var(--hiker))`,
                  "--pace": `${h.pace}s`,
                } as CSSProperties
              }
            >
              <button
                type="button"
                aria-label={`${h.name}: what have you been up to?`}
                aria-expanded={open}
                onClick={() => setTalking(open ? null : i)}
                className="absolute bottom-0 left-0 flex min-h-11 min-w-11 -translate-x-1/2 cursor-pointer items-end justify-center"
              >
                <span
                  className="hiker-body relative block"
                  style={{
                    width: `calc(${h.w} * var(--hiker))`,
                    height: `calc(${h.h} * var(--hiker))`,
                  }}
                >
                  {h.art.map((a) => (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny SVG drawing
                    <img
                      key={a.src}
                      src={a.src}
                      alt=""
                      draggable={false}
                      className={`block max-w-none ${a.className ?? ""}`}
                      style={{
                        width: `calc(${a.w} * var(--hiker))`,
                        height: `calc(${a.h} * var(--hiker))`,
                      }}
                    />
                  ))}
                </span>
              </button>
              {/* Always there so screen readers announce what appears in it. */}
              <div
                aria-live="polite"
                className="pointer-events-none absolute left-0"
                style={{ bottom: `calc(${h.h} * var(--hiker) + 4px)` }}
              >
                {open && (
                  <div
                    className={`animate-bubble-up absolute bottom-0 h-[127px] w-[190px] ${
                      h.flip
                        ? "right-[-56px] origin-[70.6%_100%] rotate-[10deg]"
                        : "left-[-56px] origin-[29.4%_100%] rotate-[-10deg]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- SVG speech bubble */}
                    <img
                      src="/about/bubble.svg"
                      alt=""
                      className={`absolute inset-0 size-full max-w-none ${h.flip ? "-scale-x-100" : ""}`}
                    />
                    <p className="relative flex h-[103px] items-center justify-center px-4 text-center text-[14px] leading-tight text-balance text-black">
                      {h.says}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
