import Link from "next/link";
import DemoLoop from "@/components/DemoLoop";
import { BUTTON, FILLED_ACCENT, OUTLINE } from "@/components/button";
import { EMAIL, LINKEDIN_URL } from "@/components/SiteFooter";

const DEMO = [
  {
    label: "problem",
    text: "Nostalgia is often a full sensory experience based around smells and tastes that might not be available.",
  },
  {
    label: "solution",
    text: "Build personalized boxes with a simple website as a clean slate for memories and a 3D unboxing experience to immerse you.",
  },
  { label: "result", text: "Third Place at the rekindle designathon." },
];

/** Caitlin's own drawings from the design, in the gaps around the pitch. Those near
 * the bottom are placed from the sand up, so they stay clear of the text. */
const FISH = [
  {
    src: "/art/fish-shark.webp",
    width: 800,
    height: 418,
    className:
      "bottom-[178px] left-[5%] w-[150px] -scale-x-100 -rotate-[9deg] lg:top-[calc(715*var(--u))] lg:bottom-auto lg:left-[calc(90*var(--u))] lg:w-[calc(480*var(--u))]",
  },
  {
    src: "/art/fish-smiling.webp",
    width: 800,
    height: 474,
    className:
      "right-[14%] bottom-[200px] w-[78px] -rotate-12 lg:right-auto lg:bottom-[calc(max(224*var(--u),200px)-27*var(--u))] lg:left-[calc(500*var(--u))] lg:w-[calc(170*var(--u))]",
  },
  {
    src: "/art/fish-bubbles.webp",
    width: 326,
    height: 383,
    className:
      "right-[5%] bottom-[240px] w-[28px] lg:right-auto lg:bottom-[calc(max(224*var(--u),200px)+47*var(--u))] lg:left-[calc(684*var(--u))] lg:w-[calc(68*var(--u))]",
  },
  {
    src: "/art/fish-round.webp",
    width: 800,
    height: 443,
    className:
      "top-[88px] right-[5%] w-[70px] -scale-x-100 -rotate-[10deg] lg:top-[calc(140*var(--u))] lg:right-auto lg:left-[calc(1170*var(--u))] lg:w-[calc(180*var(--u))]",
  },
  {
    src: "/art/fish-striped.webp",
    width: 800,
    height: 363,
    className:
      "hidden rotate-[7deg] lg:top-[calc(478*var(--u))] lg:left-[calc(1050*var(--u))] lg:block lg:w-[calc(340*var(--u))]",
  },
  {
    src: "/art/fish-star.webp",
    width: 502,
    height: 379,
    className:
      "hidden rotate-[18deg] lg:bottom-[calc(max(224*var(--u),200px)-10*var(--u))] lg:left-[calc(1230*var(--u))] lg:block lg:w-[calc(100*var(--u))]",
  },
];

const LINK = "underline decoration-2 underline-offset-4 hover:decoration-4";

/**
 * Everything below the home hero, drawn like the projects page with one flat
 * shape per terrain: the hero's triangles run into ellipses of water (the
 * pitch), then low ellipses of sand (the demo and contact).
 */
export default function HomeBeach() {
  return (
    <>
      <section
        aria-labelledby="pitch"
        className="home-canvas @container relative -mt-px overflow-clip bg-mist text-white"
      >
        {/* The hero's mountains with their sides run on down into the water. */}
        <div aria-hidden className="hero-canvas">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
          <img
            src="/art/home-foothills.svg"
            alt=""
            className="pointer-events-none absolute top-[calc(1px-613*var(--m))] left-[calc(-151*var(--mx))] block h-[calc(1046*var(--m))] w-[calc(1934*var(--mx))] max-w-none"
          />
        </div>
        <ShapeArt src="/art/home-water.svg" />
        <div className="pointer-events-none absolute inset-0 lg:inset-x-[calc(50cqw-756*var(--u))]">
          {FISH.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element -- decorative drawing, already sized
            <img
              key={f.src}
              src={f.src}
              width={f.width}
              height={f.height}
              loading="lazy"
              alt=""
              className={`pointer-events-none absolute h-auto ${f.className}`}
            />
          ))}
        </div>
        <div className="relative px-4 pt-32 pb-72 lg:px-[calc(50cqw-652*var(--u))] lg:pt-[calc(232*var(--u))] lg:pb-[calc(144*var(--u)+max(224*var(--u),200px))]">
          <h2
            id="pitch"
            className="max-w-[26em] text-[22px] leading-snug lg:text-[length:calc(36*var(--u))]"
          >
            I’m Caitlin, studying Systems Design Engineering at the University
            of Waterloo. My mindset is simple:
          </h2>
          <p className="mt-6 font-display text-[8.6cqw] leading-[1.15] lg:mt-[calc(40*var(--u))] lg:text-[length:calc(70*var(--u))] lg:leading-[1.2] lg:whitespace-nowrap">
            <span className="block">examine the data for a question, </span>
            <span className="block lg:pl-[calc(80*var(--u))]">
              answer the question,{" "}
            </span>
            <span className="block lg:pl-[calc(160*var(--u))]">
              build the answer.
            </span>
          </p>
          <div className="mt-10 lg:mt-[calc(72*var(--u))] lg:ml-[calc(600*var(--u))]">
            <p className="text-body leading-relaxed">
              So far that’s meant optimizing customer experience for Herb
              Immortal, building{" "}
              <Link href="/projects#homebuddy" className={LINK}>
                a voice companion that helps seniors age at home
              </Link>
              , and finding out{" "}
              <Link href="/projects#pwhl-vs-nhl" className={LINK}>
                why PWHL games score less than NHL
              </Link>
              .
            </p>
            <p className="mt-6 font-hand text-[32px] leading-[1.05] lg:mt-[calc(32*var(--u))] lg:text-[length:calc(46*var(--u))]">
              Currently, I’m figuring out how to recommend the best movies and TV
              shows for you!
            </p>
          </div>
        </div>
      </section>

      {/* Overlaps the water by at least 200px, so no gap shows between them in
          small windows. */}
      <div className="home-canvas @container relative -mt-60 overflow-clip pt-60 text-black lg:-mt-[max(224*var(--u),200px)] lg:pt-[max(224*var(--u),200px)]">
        <ShapeArt src="/art/home-sand.svg" />

        <section
          aria-labelledby="demo"
          className="relative px-4 pt-6 lg:px-[calc(50cqw-652*var(--u))] lg:pt-[calc(24*var(--u))]"
        >
          <h2
            id="demo"
            className="font-display text-[12.6cqw] leading-[1.1] uppercase lg:text-[length:calc(160*var(--u))]"
          >
            Boxtalgia
          </h2>
          <div className="mt-6 grid gap-8 lg:mt-[calc(40*var(--u))] lg:grid-cols-[calc(850*var(--u))_1fr] lg:gap-[calc(56*var(--u))]">
            <div>
              <DemoLoop
                src="/projects/boxtalgia-loop.mp4"
                poster="/projects/boxtalgia-loop-poster.jpg"
                label="Boxtalgia demo: the site researches your hometown, then a 3D box opens to reveal a recipe, spices, stamps and a candle"
              />
            </div>
            <div className="flex flex-col justify-between gap-8">
              <dl className="space-y-5 lg:space-y-[calc(24*var(--u))]">
                {DEMO.map((d) => (
                  <div key={d.label}>
                    <dt className="font-display text-body">
                      {d.label}
                    </dt>
                    <dd className="mt-1 text-body leading-normal">
                      {d.text}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects#boxtalgia"
                  className={`${BUTTON} ${FILLED_ACCENT}`}
                >
                  case study
                </Link>
                <a
                  href="https://boxtalgia.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BUTTON} ${OUTLINE}`}
                >
                  try it live
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="contact"
          className="relative px-4 pt-24 pb-24 lg:px-[calc(50cqw-652*var(--u))] lg:pt-[calc(152*var(--u))] lg:pb-[calc(128*var(--u))]"
        >
          <h2
            id="contact"
            className="font-hand text-[20cqw] leading-none lg:text-[length:calc(150*var(--u))]"
          >
            let’s talk!
          </h2>
          <p className="mt-3 font-display text-[clamp(16px,4.6cqw,24px)] lg:text-[length:max(calc(24*var(--u)),18px)]">
            seeking spring 2027 co-ops
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-[calc(24*var(--u))]">
            <a
              href={`mailto:${EMAIL}`}
              className={`${BUTTON} ${FILLED_ACCENT}`}
            >
              email me
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} ${OUTLINE}`}
            >
              linkedin
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

/** Flat shape art stretched over its section; wider than a phone's screen. */
function ShapeArt({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its slot
    <img
      src={src}
      alt=""
      className="pointer-events-none absolute top-0 left-[-110%] block h-full w-[320%] max-w-none lg:left-0 lg:w-full"
    />
  );
}
