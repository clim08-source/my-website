import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "Experience — Caitlin" };
export const viewport: Viewport = { themeColor: "#283e32" };

type Role = {
  /** Wooden arrow for work, blue park sign for teams, yellow diamond for leading and volunteering. */
  sign: "wood" | "park" | "diamond";
  kind: string;
  dates: string;
  title: string;
  place: string;
  did: string[];
};

/** Newest start date first: the trail runs down from the summit. */
const ROLES: Role[] = [
  {
    sign: "wood",
    kind: "work",
    dates: "dec 2026 - now",
    title: "Front-end & UI/UX Developer",
    place: "Forme AI",
    did: [
      "Redesigning website and app screens to fit brand identity and intended users for health-tech start-up",
      "Interviewing members of targeted audience for product iterations",
      "Leveraging AI tools (Claude Code) to transform user feedback into tangible software updates",
    ],
  },
  {
    sign: "wood",
    kind: "work",
    dates: "nov - dec 2026",
    title: "Research Lead - User Experience",
    place: "Herb Immortal",
    did: [
      "Analyzed existing customer and employer experiences to develop comprehensive customer experience optimization strategy presented to company leadership",
      "Evaluated end-to-end customer journeys and concept prototypes for theAHI, assessing perceived platform trust, usability, and feature relevance from a prospective user perspective",
    ],
  },
  {
    sign: "diamond",
    kind: "volunteer",
    dates: "oct 2026 - now",
    title: "NBA Crisis Moderator",
    place: "University of Toronto Model United Nations",
    did: ["Moderating NBA business debate for 30+ students"],
  },
  {
    sign: "park",
    kind: "club",
    dates: "oct 2026 - now",
    title: "Member",
    place: "UW Analytics Group for Games and Sports",
    did: [
      "Sports analytics, primarily investigating data gaps in women’s professional leagues",
      "Using R and public data packages to analyze difference between women’s and men’s play",
    ],
  },
  {
    sign: "park",
    kind: "design team",
    dates: "oct - dec 2026",
    title: "Mechanical Subteam Member",
    place: "Electrium Mobility Design Team",
    did: [
      "Built electric skateboard, collaborating cross-functionally across mechanical, electrical, and firmware teams",
      "Designed boxes to enclose wiring and motors through using SolidWorks",
    ],
  },
  {
    sign: "diamond",
    kind: "executive",
    dates: "apr 2025 - apr 2026",
    title: "Chief of Staff",
    place: "Canadian High School Model United Nations",
    did: ["Managed 50+ staff\u00a0for\u00a0conference of 400+ attendees"],
  },
  {
    sign: "diamond",
    kind: "executive",
    dates: "jul 2024 - jun 2026",
    title: "Director of Human Resources",
    place: "Helping Hearts Youth Foundation",
    did: ["Managed 600+ students to raise over $100,000"],
  },
];

/* The scene is in design px on its own 1800-wide canvas, from the bottom of
   the header down. Signs alternate right, left, right… with a bend at each. */
const MIDDLE = 900;
const HEIGHT = 2490;
const FIRST_BEND = 420;
const STEP = 290;
const PEAK_Y = 170;

/** The mountain drawing (2837 x 1889.84, peak at 1410.5, 65.84), placed so
    its peak is mid-canvas and its lowest hill reaches the footer. */
const SCALE_X = 1.85;
const SCALE_Y = 1.5;
const DRAWING = {
  x: MIDDLE - 1410.5 * SCALE_X,
  y: PEAK_Y - 65.84 * SCALE_Y,
  width: 2837 * SCALE_X,
  height: 1889.84 * SCALE_Y,
};

/** The trail: summit, one bend per sign, then off the bottom of the page. */
const TRAIL: [x: number, y: number][] = [
  [MIDDLE, PEAK_Y + 12],
  ...ROLES.map((_, i): [number, number] => [MIDDLE + (i % 2 === 0 ? 130 : -130), FIRST_BEND + i * STEP]),
  [MIDDLE - 110, HEIGHT + 40],
];

/** Faint pines in the header: [x %, y %, height in px, opacity]. */
const PINES = [
  [3, 78, 26, 0.16], [7, 58, 18, 0.12], [11, 86, 22, 0.14], [17, 30, 16, 0.1], [21, 84, 18, 0.12],
  [29, 90, 24, 0.14], [36, 14, 16, 0.1], [44, 88, 18, 0.12], [53, 12, 18, 0.1], [61, 90, 22, 0.14],
  [70, 84, 16, 0.12], [78, 90, 24, 0.14], [86, 52, 18, 0.12], [90, 82, 26, 0.16], [96, 62, 20, 0.12],
];

const pine = (x: number, y: number, h: number) =>
  `M${x} ${y - h}L${x + h * 0.22} ${y - h * 0.5}H${x + h * 0.13}L${x + h * 0.3} ${y - h * 0.12}H${x + h * 0.05}V${y}H${x - h * 0.05}V${y - h * 0.12}H${x - h * 0.3}L${x - h * 0.13} ${y - h * 0.5}H${x - h * 0.22}Z`;

/** British Columbia's flag, kept to simple shapes: 100 x 60, pole at the left. */
function Flag() {
  return (
    <>
      <path d="M-4 -4H0V88H-4Z" fill="#1e1e1e" />
      <path d="M0 0H100V60H0Z" fill="#f4f5f2" />
      <path d="M0 0H100V30H0Z" fill="#123c7c" />
      <path d="M0 0L100 30M100 0L0 30" stroke="#f4f5f2" strokeWidth={6} />
      <path d="M0 0L100 30M100 0L0 30" stroke="#c8202f" strokeWidth={2} />
      <path d="M50 0V30M0 15H100" stroke="#f4f5f2" strokeWidth={11} />
      <path d="M50 0V30M0 15H100" stroke="#c8202f" strokeWidth={6} />
      <path d="M43 20V10L46.5 14L50 8L53.5 14L57 10V20Z" fill="#f2b632" />
      {[38, 47, 56].map((y) => (
        <path key={y} d={`M0 ${y}L12.5 ${y - 3}L25 ${y}L37.5 ${y - 3}L50 ${y}L62.5 ${y - 3}L75 ${y}L87.5 ${y - 3}L100 ${y}`} fill="none" stroke="#123c7c" strokeWidth={4} />
      ))}
      <path d="M26 60L34 53L30 44L40 46L42 36L50 42L58 36L60 46L70 44L66 53L74 60Z" fill="#f2b632" />
    </>
  );
}

/* Sign sizes are all in em, so one font size on the list scales the lot. */

/** Two tones of plank, with the tip on the left. */
function Planks({ flip }: { flip: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 400 204" preserveAspectRatio="none" className={`absolute inset-0 size-full ${flip ? "-scale-x-100" : ""}`}>
      <path d="M42 0H400V204H42L0 102Z" fill="#3a2010" />
      <path d="M21 51L42 0H110V51Z M250 0H400V51H250Z M42 51H180V102H42Z M0 102H42V153H21Z M250 102H400V153H250Z M180 153H310V204H180Z" fill="#502a18" />
    </svg>
  );
}

function Heading({ role }: { role: Role }) {
  return (
    <>
      <p className="flex flex-wrap justify-between gap-x-[1em] font-mono text-[0.9em]">
        <span>{role.kind}</span>
        <span>{role.dates}</span>
      </p>
      <h2 className="mt-[0.4em] font-display text-[1.2em] leading-[1.15] text-balance">{role.title}</h2>
      <p className="mt-[0.2em] italic">{role.place}</p>
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-[0.6em] list-disc space-y-[0.4em] pl-[1.2em]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** `flip` is for signs left of the trail: a wooden arrow then points right. */
function Sign({ role, flip }: { role: Role; flip: boolean }): ReactNode {
  if (role.sign === "wood") {
    return (
      <div className="relative w-[26em] text-white lg:w-[30em]">
        <span aria-hidden className={`absolute top-[2em] -bottom-[3em] w-[0.9em] bg-[#2c170b] ${flip ? "right-[32%]" : "left-[32%]"}`} />
        <span aria-hidden className={`absolute top-[2em] -bottom-[3em] w-[0.9em] bg-[#2c170b] ${flip ? "left-[14%]" : "right-[14%]"}`} />
        <Planks flip={flip} />
        <div className={`relative flex min-h-[16em] flex-col justify-center py-[1em] ${flip ? "pr-[3.8em] pl-[1.3em]" : "pr-[1.3em] pl-[3.8em]"}`}>
          <Heading role={role} />
          <Bullets items={role.did} />
        </div>
      </div>
    );
  }

  if (role.sign === "park") {
    return (
      <div className="mx-[1em] w-[24em] rounded-[1em] bg-[#0d669b] p-[0.6em] lg:w-[28em] text-white">
        <div className="flex min-h-[14.8em] flex-col justify-center rounded-[0.6em] border-[0.35em] border-mist px-[1.1em] py-[0.8em]">
          <Heading role={role} />
          <Bullets items={role.did} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[25em] w-[26em] items-center justify-center text-center text-black lg:h-[21em] lg:w-[30em]">
      <svg aria-hidden viewBox="0 0 300 210" preserveAspectRatio="none" strokeLinejoin="round" className="absolute inset-0 size-full">
        {["M150 8L292 105L150 202L8 105Z", "M150 22L272 105L150 188L28 105Z"].map((d) => (
          <g key={d} fill="#d3c07b">
            <path d={d} stroke="black" strokeWidth={15} />
            <path d={d} stroke="#d3c07b" strokeWidth={7} />
          </g>
        ))}
      </svg>
      <div className="relative flex flex-col items-center text-balance">
        <p className="font-mono text-[0.9em] whitespace-pre-line">{`${role.kind}\n${role.dates}`}</p>
        <h2 className="mt-[0.2em] max-w-[11em] font-display text-[1.2em] leading-[1.15] lg:max-w-[14em]">{role.title}</h2>
        <p className="mt-[0.2em] max-w-[13em] italic lg:max-w-none">{role.place}</p>
        <p className="mt-[0.4em] max-w-[10em] lg:max-w-[15em]">{role.did}</p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="flex flex-1 flex-col bg-forest">
      <main
        id="main"
        className="page-canvas @container relative isolate overflow-clip bg-mist text-black"
      >
        <div className="relative flex h-[calc(172px+11cqw)] items-center justify-center bg-forest lg:h-[calc(390*var(--u))]">
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
            {PINES.map(([x, y, h, opacity]) => (
              <svg key={x} x={`${x}%`} y={`${y}%`} overflow="visible">
                <path d={pine(0, 0, h)} fill="white" opacity={opacity} />
              </svg>
            ))}
          </svg>
          <SiteNav logoClassName="text-logo" className="text-mist" />
          <h1 className="relative font-display text-[12.4cqw] leading-[1.2] whitespace-nowrap text-mist lg:text-[length:calc(142*var(--u))]">
            EXPERIENCE
          </h1>
        </div>

        <div className="relative overflow-clip lg:h-[calc(2490*var(--u))] lg:[--u:calc(clamp(992px,80cqw,1400px)/1800)]">
          {/* Small screens: the same drawing, stretched behind the list. */}
          <svg aria-hidden viewBox="1180 15 461 1597" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full lg:hidden">
            <image href="/art/experience-mountains.svg" width={2837} height={1889.84} />
          </svg>

          {/* Large screens: one drawing, wider than any window. */}
          <svg
            aria-hidden
            viewBox={`${MIDDLE - 2500} 0 5000 ${HEIGHT}`}
            className="absolute top-0 left-1/2 -z-10 hidden h-[calc(2490*var(--u))] w-[calc(5000*var(--u))] max-w-none -translate-x-1/2 lg:block"
          >
            {/* Carries the left-hand hills on to the footer in very wide windows. */}
            <path d={`M-1600 ${DRAWING.y + 1131 * SCALE_Y}H${MIDDLE}V${HEIGHT}H-1600Z`} fill="#283e32" />
            <g transform={`translate(${MIDDLE} ${PEAK_Y - 128}) scale(1.5)`}>
              <Flag />
            </g>
            <image href="/art/experience-mountains.svg" preserveAspectRatio="none" {...DRAWING} />
            {/* The trail widens as it comes down towards you. */}
            {TRAIL.slice(1).map(([x, y], i) => (
              <line key={y} x1={TRAIL[i][0]} y1={TRAIL[i][1]} x2={x} y2={y} stroke="#dccba8" strokeWidth={14 + i * 7} strokeLinecap="round" />
            ))}
            <g className="trail-walker" style={{ offsetPath: `path("M${TRAIL.map((p) => p.join(" ")).join("L")}")` }}>
              <image href="/about/hiker.svg" x={-20} y={-108} width={72} height={114} />
            </g>
          </svg>

          {/* Small screens: the flag on the stretched drawing's peak. */}
          <svg aria-hidden viewBox="-4 -4 104 92" className="absolute top-[3.2%] left-1/2 -z-10 h-[72px] -translate-y-full overflow-visible lg:hidden">
            <Flag />
          </svg>

          <ol className="px-2 pt-36 pb-16 text-[min(16px,3.7cqw)] leading-[1.35] sm:px-8 lg:relative lg:mx-auto lg:w-[calc(1800*var(--u))] lg:p-0 lg:text-[calc(24*var(--u))]">
            {ROLES.map((r, i) => {
              const flip = i % 2 === 1;
              return (
                <li
                  key={r.place}
                  className={`relative flex pb-[8em] last:pb-0 lg:absolute lg:top-[calc(var(--y)*var(--u))] lg:-translate-y-1/2 lg:pb-0 ${
                    flip ? "justify-start lg:left-0" : "justify-end lg:right-0"
                  }`}
                  style={{ "--y": TRAIL[i + 1][1] } as CSSProperties}
                >
                  {/* Small screens: each sign brings its own stretch of trail. */}
                  <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full overflow-visible lg:hidden">
                    <line
                      x1={i === 0 ? 50 : flip ? 75 : 25}
                      y1={i === 0 ? 5 : 0}
                      x2={flip ? 25 : 75}
                      y2={i === ROLES.length - 1 ? 130 : 100}
                      stroke="#dccba8" strokeWidth={18 + i * 3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                  {/* Small screens: the hiker rests at the third bend. */}
                  {i === 2 && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src="/about/hiker.svg" alt="" className="absolute bottom-0 left-3/4 h-[76px] -translate-x-1/2 lg:hidden" />
                  )}
                  <Sign role={r} flip={flip} />
                </li>
              );
            })}
          </ol>
        </div>
      </main>

      <SiteFooter className="bg-forest text-mist" iconClassName="invert" />
    </div>
  );
}
