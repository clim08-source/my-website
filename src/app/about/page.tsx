import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Hikers from "@/components/Hikers";
import SiteFooter, { EMAIL } from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "About me — Caitlin" };
export const viewport: Viewport = { themeColor: "#c6aaa3" };

const archivoItalic = Archivo({ subsets: ["latin"], style: "italic" });

function Em({ children }: { children: string }) {
  return <em className={archivoItalic.className}>{children}</em>;
}

export default function Page() {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      {/* Content sits in a centred column (see .page-canvas); the mountains,
          clouds and hikers span the full width. */}
      <main
        id="main"
        className="page-canvas @container relative isolate overflow-clip bg-mist text-black"
      >
        <div className="relative bg-rose pt-20 pb-4 text-ink lg:h-[calc(300*var(--u))] lg:p-0">
          {/* The nav keeps the size it has on every other page. */}
          <SiteNav className="text-ink [--u:calc(100cqw/1512)]" />
          <h1 className="text-center font-display text-[14.2cqw] leading-[1.2] lg:absolute lg:inset-x-0 lg:bottom-[calc(36*var(--u))] lg:text-[length:calc(140*var(--u))] lg:leading-[calc(152*var(--u))]">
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
              Hi, My name is Caitlin!
            </h2>
            <button
              type="button"
              popoverTarget="resume-note"
              className="flex h-11 shrink-0 cursor-pointer items-center border border-ink bg-mist px-5 text-[16px] transition-colors hover:bg-white lg:px-7"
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
              This website was designed by this specific picture I took of False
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
