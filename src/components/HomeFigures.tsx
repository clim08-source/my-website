"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Point = { x: number; y: number };

/**
 * Where a figure's feet are. "tray" is its slot; "placed" is on a mountain,
 * in design px that stretch with the mountains (--mx across, --m down);
 * "dragging" is screen px from the hero's top left corner.
 */
type Spot =
  | { at: "tray" }
  | ({ at: "placed"; walk: Point } & Point)
  | ({ at: "dragging" } & Point);

/** Sizes from the design, evenly spaced in the tray; perch is where a click sends it. */
const FIGURES: {
  name: string;
  src: string;
  w: number;
  h: number;
  /** How the design tilts or flips the drawing. */
  pose?: string;
  slot: Point;
  perch: Point;
}[] = [
  { name: "Climber", src: "/figures/climber.svg", w: 31.9, h: 44, pose: "rotate-15 -scale-x-100", slot: { x: 164, y: 768 }, perch: { x: 300, y: 640 } },
  { name: "Jumping girl", src: "/figures/jumper.svg", w: 43.6, h: 48.7, slot: { x: 246, y: 770 }, perch: { x: 340, y: 500 } },
  { name: "Skier", src: "/figures/skier.svg", w: 52, h: 48, slot: { x: 338, y: 770 }, perch: { x: 450, y: 560 } },
  { name: "Dog", src: "/figures/dog.svg", w: 55.8, h: 33.8, slot: { x: 435, y: 764 }, perch: { x: 490, y: 680 } },
  { name: "Parent and child", src: "/figures/parent-and-child.svg", w: 37.9, h: 35.5, slot: { x: 526, y: 764 }, perch: { x: 85, y: 620 } },
];

/** The triangles in /art/mountains.svg, back to front: peak, then the base. */
const MOUNTAINS = [
  { x: 1218.5, y: 369, left: 871.7, right: 1565.3, base: 1038 },
  { x: 1483.5, y: 772, left: 1224.1, right: 1742.9, base: 1064.5 },
  { x: 373.5, y: 375, left: -7.1, right: 754.1, base: 1034.3 },
  { x: 84.5, y: 450, left: -119.4, right: 288.4, base: 1173.8 },
  { x: 756, y: 642, left: 330.8, right: 1181.2, base: 1006.5 },
];
type Mountain = (typeof MOUNTAINS)[number];

/** Feet stay above this line, where the hero ends. */
const GROUND = 970;
/** Longest walk, and the shortest climb worth making, in design px. */
const WALK = 80;
const MIN_CLIMB = 30;

/** The hint shows once per visit, even after going to another page and back. */
let hinted = false;
const isFirstHint = () => {
  const first = !hinted;
  hinted = true;
  return first;
};

const isOn = (m: Mountain, p: Point) => {
  const down = (p.y - m.y) / (m.base - m.y);
  return (
    down >= 0 &&
    p.y <= Math.min(m.base, GROUND) &&
    p.x >= m.x + (m.left - m.x) * down &&
    p.x <= m.x + (m.right - m.x) * down
  );
};

/**
 * Figures waiting in a tray on the desktop home page. Drag one onto a
 * mountain and it wiggles up and down the slope; drop it anywhere else and it
 * goes back. A click or Enter also sends it up, or brings it home.
 */
export default function HomeFigures() {
  const layerRef = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<Spot[]>(() => FIGURES.map(() => ({ at: "tray" })));
  /** The figure gliding to where it goes next. */
  const [gliding, setGliding] = useState<number | null>(null);
  /** The drag under way. `at` is null until the pointer has really moved. */
  const grab = useRef<{ start: Point; offset: Point; at: Point | null } | null>(null);
  const wasDragged = useRef(false);
  /** The figure saying "put me on the mountain!". */
  const [hint, setHint] = useState<number | null>(null);
  const hintTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const showHint = (i: number) => {
    if (hint === i) clearTimeout(hintTimer.current);
    if (spots[i].at === "tray" && isFirstHint()) setHint(i);
  };
  /** Stays a moment, so a quick pass of the mouse is enough to read it. */
  const fadeHint = () => {
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHint(null), 1500);
  };

  const move = (i: number, spot: Spot) =>
    setSpots((all) => all.map((s, n) => (n === i ? spot : s)));

  /** Works out the mountain and the walk for feet at p, if it can stay. */
  const settle = (i: number, p: Point): Spot => {
    const layer = layerRef.current!;
    const box = layer.getBoundingClientRect();
    const { mx, m } = scale(layer);
    // The title, the text and the project card: nobody walks over those.
    const solid = [...layer.parentElement!.querySelectorAll("[data-solid]")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        left: (r.left - box.left) / mx,
        right: (r.right - box.left) / mx,
        top: (r.top - box.top) / m,
        bottom: (r.bottom - box.top) / m,
      };
    });
    const half = (FIGURES[i].w * m) / mx / 2;
    const isClear = (q: Point) =>
      solid.every(
        (r) =>
          q.x + half < r.left ||
          q.x - half > r.right ||
          q.y < r.top ||
          q.y - FIGURES[i].h > r.bottom,
      );

    const mountain = MOUNTAINS.findLast((peak) => isOn(peak, p));
    if (!mountain || !isClear(p)) return { at: "tray" };

    const far = Math.hypot(mountain.x - p.x, mountain.y - p.y) || 1;
    const longest = (direction: 1 | -1): Point => {
      let walk = { x: 0, y: 0 };
      for (let d = 5; d <= WALK && (direction === -1 || d < far); d += 5) {
        const step = {
          x: ((mountain.x - p.x) / far) * d * direction,
          y: ((mountain.y - p.y) / far) * d * direction,
        };
        const q = { x: p.x + step.x, y: p.y + step.y };
        if (!isOn(mountain, q) || !isClear(q)) break;
        walk = step;
      }
      return walk;
    };
    const up = longest(1);
    const down = longest(-1);
    const climbs = length(up) >= MIN_CLIMB || length(up) >= length(down);
    return { at: "placed", ...p, walk: climbs ? up : down };
  };

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    wasDragged.current = false;
    if (e.button !== 0) return;
    // The anchor is a zero-size box at the feet, wherever the walk is now.
    const feet = e.currentTarget.parentElement!.getBoundingClientRect();
    grab.current = {
      start: { x: e.clientX, y: e.clientY },
      offset: { x: feet.left - e.clientX, y: feet.top - e.clientY },
      at: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (i: number, e: PointerEvent) => {
    const g = grab.current;
    if (!g) return;
    if (!g.at && Math.hypot(e.clientX - g.start.x, e.clientY - g.start.y) < 5) return;
    wasDragged.current = true;
    setHint(null);
    setGliding(null);
    const box = layerRef.current!.getBoundingClientRect();
    g.at = {
      x: clamp(e.clientX + g.offset.x - box.left, box.width),
      y: clamp(e.clientY + g.offset.y - box.top, box.height),
    };
    move(i, { at: "dragging", ...g.at });
  };

  /** Uses the drag's own position: the last move may not have rendered yet. */
  const onPointerEnd = (i: number, dropped: boolean) => {
    const g = grab.current;
    grab.current = null;
    if (!g?.at) return;
    const { mx, m } = scale(layerRef.current!);
    const next: Spot = dropped
      ? settle(i, { x: g.at.x / mx, y: g.at.y / m })
      : { at: "tray" };
    if (next.at === "tray") setGliding(i);
    move(i, next);
  };

  const onClick = (i: number) => {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }
    setHint(null);
    setGliding(i);
    move(i, spots[i].at === "tray" ? settle(i, FIGURES[i].perch) : { at: "tray" });
  };

  return (
    <div
      ref={layerRef}
      role="group"
      aria-label="Figures to put on the mountains"
      className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
    >
      <div
        data-solid
        className="pointer-events-auto absolute select-none top-[calc(712*var(--u))] left-[calc(50%-652*var(--u))] h-[calc(68*var(--u))] w-[calc(485*var(--u))] border border-ink bg-paper"
      />
      {FIGURES.map((f, i) => {
        const spot = spots[i];
        const placed = spot.at === "placed";
        return (
          <div
            key={f.name}
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget) setGliding(null);
            }}
            className={`absolute ${spot.at === "dragging" ? "z-10" : ""} ${
              gliding === i ? "transition-[left,top] duration-500 ease-out" : ""
            }`}
            style={feetStyle(spot, f.slot)}
          >
            <div
              className={`absolute ${placed && gliding !== i ? "hiker climbing" : ""}`}
              style={
                placed
                  ? ({
                      "--dx": `calc(${spot.walk.x} * var(--mx))`,
                      "--dy": `calc(${spot.walk.y} * var(--m))`,
                      "--pace": `${(1.5 + length(spot.walk) / 16).toFixed(1)}s`,
                    } as CSSProperties)
                  : undefined
              }
            >
              <button
                type="button"
                aria-label={`${f.name}: ${placed ? "bring back to the tray" : "send up a mountain"}`}
                onPointerEnter={() => showHint(i)}
                onPointerLeave={fadeHint}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) showHint(i);
                }}
                onBlur={fadeHint}
                onPointerDown={onPointerDown}
                onPointerMove={(e) => onPointerMove(i, e)}
                onPointerUp={() => onPointerEnd(i, true)}
                onPointerCancel={() => onPointerEnd(i, false)}
                onLostPointerCapture={() => onPointerEnd(i, false)}
                onClick={() => onClick(i)}
                className="figure pointer-events-auto absolute bottom-0 left-0 flex min-h-10 min-w-11 -translate-x-1/2 cursor-grab touch-none items-end justify-center select-none active:cursor-grabbing"
              >
                <span
                  className={`block ${placed ? "hiker-body" : "figure-body"}`}
                  style={{
                    width: `calc(${f.w} * var(--u))`,
                    height: `calc(${f.h} * var(--u))`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG drawing */}
                  <img
                    src={f.src}
                    alt=""
                    draggable={false}
                    className={`block size-full max-w-none ${f.pose ?? ""}`}
                  />
                </span>
              </button>
              {hint === i && (
                <div
                  aria-hidden
                  className="animate-bubble-up absolute left-[-41px] h-[94px] w-[140px] origin-[29.4%_100%]"
                  style={{ bottom: `calc(${f.h} * var(--u) + 6px)` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG speech bubble */}
                  <img src="/about/bubble.svg" alt="" className="absolute inset-0 size-full max-w-none" />
                  <p className="relative flex h-[76px] items-center justify-center px-3 text-center font-hand text-[21px] leading-none text-balance text-black">
                    put me on the mountain!
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const length = (p: Point) => Math.hypot(p.x, p.y);
const clamp = (n: number, max: number) => Math.min(Math.max(n, 0), max);

/** Screen px per design px of the mountains. The hero is 982 tall. */
const scale = (layer: HTMLElement) => ({
  mx: layer.clientWidth / 1512,
  m: layer.clientHeight / 982,
});

const feetStyle = (spot: Spot, slot: Point): CSSProperties => {
  if (spot.at === "dragging") return { left: spot.x, top: spot.y };
  if (spot.at === "placed")
    return { left: `calc(${spot.x} * var(--mx))`, top: `calc(${spot.y} * var(--m))` };
  return {
    left: `calc(50% + ${slot.x - 756} * var(--u))`,
    top: `calc(${slot.y} * var(--u))`,
  };
};
