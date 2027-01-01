import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Hikers from "@/components/Hikers";
import SiteFooter, { EMAIL } from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { BUTTON, OUTLINE } from "@/components/button";

export const metadata: Metadata = { title: "About me — Caitlin" };
export const viewport: Viewport = { themeColor: "#c6aaa3" };

const archivoItalic = Archivo({ subsets: ["latin"], style: "italic" });

function Em({ children }: { children: string }) {
  return <em className={archivoItalic.className}>{children}</em>;
}

/** A maple leaf of straight edges, in a 24×24 box. */
const LEAF =
  "M12 0L14.6 5.2L14.1 9L20 5.4L19.6 8.8L23.6 10.4L17.2 15.8L18.2 18.8L12.7 17.6L12.7 24L11.3 24L11.3 17.6L5.8 18.8L6.8 15.8L0.4 10.4L4.4 8.8L4 5.4L9.9 9L9.4 5.2Z";

/**
 * Faint leaves falling down the header, turning as they drop: a swaying trail
 * on each side and a few around the title.
 * [x %, y %, size in px, rotation in degrees, opacity]
 */
const LEAVES = [
  [14, 4, 16, -25, 0.3], [18, 19, 19, 0, 0.35], [19, 37, 21, 30, 0.4],
  [15, 54, 20, 65, 0.4], [9, 68, 22, 100, 0.45], [6, 85, 18, 140, 0.35],
  [34, 7, 17, -15, 0.3], [41, 16, 19, 20, 0.35], [36, 76, 20, 75, 0.4], [44, 86, 17, 120, 0.3],
  [64, 5, 18, -30, 0.35], [62, 82, 20, 95, 0.4], [70, 74, 17, 45, 0.3],
  [84, 30, 17, -10, 0.3], [89, 44, 21, 25, 0.4], [88, 62, 20, 60, 0.4], [82, 79, 22, 105, 0.45], [95, 80, 16, 150, 0.3],
];

export default function Page() {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      {/* Content sits in a centred column (see .page-canvas); the mountains,
          clouds and hikers span the full width. */}
      <main
        id="main"
        className="page-canvas @container relative isolate overflow-clip bg-mist text-black"
      >
        <div className="relative bg-rose flex h-[calc(172px+11cqw)] items-center justify-center text-ink lg:h-[calc(390*var(--u))]">
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
            {LEAVES.map(([x, y, size, turn, opacity]) => (
              <svg key={`${x} ${y}`} x={`${x}%`} y={`${y}%`} width={size} height={size} viewBox="0 0 24 24" overflow="visible">
                <path d={LEAF} transform={`rotate(${turn} 12 12)`} fill="#7c2f2b" opacity={opacity} />
              </svg>
            ))}
          </svg>
          <SiteNav logoClassName="text-logo" className="text-ink" />
          <h1 className="relative font-display text-[14.2cqw] leading-[1.2] whitespace-nowrap lg:text-[length:calc(142*var(--u))]">
            ABOUT ME
          </h1>
        </div>

        <section
          aria-labelledby="intro"
          className="mx-auto px-4 pt-8 pb-14 lg:w-[calc(1512*var(--u))] lg:px-[calc(42*var(--u))] lg:pt-[calc(56*var(--u))] lg:pb-[calc(110*var(--u))]"
        >
          <div className="flex items-center justify-between gap-4 lg:px-[calc(28*var(--u))]">
            <h2
              id="intro"
              className="font-hand text-[clamp(34px,10cqw,56px)] leading-none lg:text-[length:calc(64*var(--u))]"
            >
              Hi, my name is Caitlin!
            </h2>
            <button
              type="button"
              popoverTarget="resume-note"
              className={`${BUTTON} ${OUTLINE}`}
            >
              resume
            </button>
            {/* A native popover: clicking elsewhere or Escape closes it. */}
            <div
              id="resume-note"
              popover="auto"
              role="status"
              className="animate-popup-in fixed inset-auto top-24 right-4 m-0 border border-ink bg-white text-black shadow-[0_3px_8px_rgba(0,0,0,0.15)] lg:right-10"
            >
              <a
                href={`mailto:${EMAIL}?subject=Resume`}
                className="block px-7 py-4 font-hand text-[32px] leading-none decoration-2 underline-offset-4 hover:underline"
              >
                email me
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:mt-[calc(50*var(--u))] lg:grid-cols-[calc(687*var(--u))_1fr] lg:gap-[calc(32*var(--u))]">
            {/* Side by side, the photo is cropped to the height of the text,
                whose first and last lines are trimmed to the letters. */}
            <div className="relative">
              <Image
                src="/about/portrait.jpg"
                alt="Caitlin smiling behind a big Canadian flag at sunset, with a maple leaf painted on one cheek"
                width={1024}
                height={768}
                loading="eager"
                sizes="(min-width: 1024px) 550px, 100vw"
                className="h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover"
              />
            </div>
            <div className="space-y-4 text-[17px] leading-normal lg:text-[length:max(calc(24*var(--u)),16px)] lg:leading-[1.3] lg:[text-box:trim-both_cap_alphabetic]">
              <p>
                Whether it’s how people interact with each other or digital
                technologies, my curiosity in understanding human behaviour to
                build solutions led me to study Systems Design Engineering at
                the University of Waterloo. I’m passionate about understanding
                the <Em>why</Em> before building the <Em>how.</Em> I’ve won
                hackathons and designathons, researched accessible technology,
                and led large teams of people at various conferences and
                non-profit organizations. Don’t worry, you’ll <Em>never</Em>{" "}
                forget that I’m from Vancouver...
              </p>
              <p>
                I’m particularly interested in answering questions through data
                analysis and transforming user data into optimized experiences,
                along with sports analytics on the side.
              </p>
              <div>
                <p>Outside of work, school, and sleeping, you can find me:</p>
                <ul className="list-disc pl-7">
                  <li>Overestimating my pickleball skills</li>
                  <li>
                    Being a somewhat unfortunate Canadian sports fan (go
                    Canucks, Goldeneyes, Tempo, Whitecaps, and Raptors!)
                  </li>
                  <li>Grinding away at Tetris</li>
                  <li>Thinking about what my next meal will be</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="hikers"
          className="relative pb-10 [--hiker:0.95px] lg:h-[calc(892*var(--u))] lg:pb-0 lg:[--hiker:calc(1.4*var(--u))]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
          <img
            src="/about/mountains.svg"
            alt=""
            className="pointer-events-none absolute top-[-45%] left-[-36%] -z-10 block h-[210%] w-[240%] max-w-none lg:top-[calc(-203*var(--u))] lg:left-[-16.27%] lg:h-[calc(1771*var(--u))] lg:w-[133.2%]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
          <img
            src="/about/clouds.svg"
            alt=""
            className="pointer-events-none absolute bottom-[-70px] left-[-90%] -z-10 block h-[330px] w-[300%] max-w-none lg:top-[calc(661*var(--u))] lg:bottom-auto lg:left-[-4.9%] lg:h-[calc(330*var(--u))] lg:w-[109.4%]"
          />

          <h2
            id="hikers"
            className="px-4 font-display text-[24px] leading-tight lg:absolute lg:top-[calc(100*var(--u))] lg:left-[31.6%] lg:w-[calc(560*var(--u))] lg:p-0 lg:text-[length:calc(36*var(--u))]"
          >
            Click a hiker to see what I’ve been up to at Waterloo!
          </h2>

          <Hikers />

          <figure className="relative mx-auto mt-10 w-[210px] translate-x-6 lg:absolute lg:top-[calc(290*var(--u))] lg:left-[80.3%] lg:m-0 lg:w-[calc(255*var(--u))] lg:translate-x-0">
            <Image
              src="/about/false-creek.jpg"
              alt="Dragon boats on False Creek at dusk, with the North Shore mountains and pink clouds behind"
              width={724}
              height={1086}
              sizes="210px"
              className="h-auto w-full"
            />
            <figcaption className="mt-3 font-hand text-[24px] leading-none lg:text-[length:max(calc(32*var(--u)),20px)]">
              This website was inspired by this specific picture I took of False
              Creek in Vancouver last summer!
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element -- hand-drawn SVG arrow */}
            <img
              src="/about/arrow.svg"
              alt=""
              className="pointer-events-none absolute right-[calc(100%+4px)] bottom-6 block h-[260px] w-[80px] max-w-none lg:bottom-[calc(20*var(--u))] lg:h-[calc(382*var(--u))] lg:w-[calc(117*var(--u))]"
            />
          </figure>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
