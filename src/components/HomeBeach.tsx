import Link from "next/link";
import DemoLoop from "@/components/DemoLoop";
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
  { label: "result", text: "Third Place at the UW designathon." },
];

const BUTTON =
  "inline-flex h-12 items-center border border-ink px-6 text-[16px] transition-colors lg:h-[calc(56*var(--u))] lg:px-[calc(32*var(--u))] lg:text-[length:max(calc(18*var(--u)),14px)]";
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
        className="@container relative -mt-px overflow-clip bg-mist text-white"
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
        <div className="relative px-4 pt-32 pb-72 lg:px-[calc(104*var(--u))] lg:pt-[calc(230*var(--u))] lg:pb-[calc(370*var(--u))]">
          <h2
            id="pitch"
            className="max-w-[26em] text-[22px] leading-snug lg:text-[length:calc(36*var(--u))]"
          >
            I’m Caitlin, studying Systems Design Engineering at the University
            of Waterloo. My mindset is simple:
          </h2>
          <p className="mt-6 font-display text-[8.6cqw] leading-[1.15] lg:mt-[calc(36*var(--u))] lg:text-[length:calc(70*var(--u))] lg:leading-[1.2] lg:whitespace-nowrap">
            <span className="block">examine the data for a question, </span>
            <span className="block lg:pl-[calc(80*var(--u))]">
              answer the question,{" "}
            </span>
            <span className="block lg:pl-[calc(160*var(--u))]">
              build the answer.
            </span>
          </p>
          <div className="mt-10 lg:mt-[calc(72*var(--u))] lg:ml-[calc(604*var(--u))]">
            <p className="text-[18px] leading-relaxed lg:text-[length:max(calc(24*var(--u)),16px)]">
              So far that’s meant customer experience optimization for Herb
              Immortal,{" "}
              <Link href="/projects#homebuddy" className={LINK}>
                a voice companion helping seniors age at home
              </Link>
              , and finding out{" "}
              <Link href="/projects#pwhl-vs-nhl" className={LINK}>
                why PWHL games score less than NHL
              </Link>
              .
            </p>
            <p className="mt-6 font-hand text-[32px] leading-[1.05] lg:mt-[calc(32*var(--u))] lg:text-[length:calc(46*var(--u))]">
              Currently I’m figuring out how to recommend the best movies and TV
              shows for you!
            </p>
          </div>
        </div>
      </section>

      <div className="@container relative -mt-60 overflow-clip pt-60 text-black lg:-mt-[calc(220*var(--u))] lg:pt-[calc(220*var(--u))]">
        <ShapeArt src="/art/home-sand.svg" />

        <section
          aria-labelledby="demo"
          className="relative px-4 pt-6 lg:px-[calc(104*var(--u))] lg:pt-[calc(24*var(--u))]"
        >
          <h2
            id="demo"
            className="font-display text-[12.6cqw] leading-[1.1] uppercase lg:text-[length:calc(160*var(--u))]"
          >
            Boxtalgia
          </h2>
          <div className="mt-6 grid gap-8 lg:mt-[calc(36*var(--u))] lg:grid-cols-[calc(850*var(--u))_1fr] lg:gap-[calc(56*var(--u))]">
            <div>
              <DemoLoop
                src="/projects/boxtalgia-loop.mp4"
                poster="/projects/boxtalgia-loop-poster.jpg"
                label="Boxtalgia demo: the site researches your hometown, then a 3D box opens to reveal a recipe, spices, stamps and a candle"
              />
            </div>
            <div className="flex flex-col justify-between gap-8">
              <dl className="space-y-5 lg:space-y-[calc(26*var(--u))]">
                {DEMO.map((d) => (
                  <div key={d.label}>
                    <dt className="font-display text-[18px] lg:text-[length:max(calc(22*var(--u)),15px)]">
                      {d.label}
                    </dt>
                    <dd className="mt-1 text-[17px] leading-normal lg:text-[length:max(calc(20*var(--u)),14px)]">
                      {d.text}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects#boxtalgia"
                  className={`${BUTTON} bg-(--accent) text-(--on-accent) hover:bg-black hover:text-mist`}
                >
                  case study
                </Link>
                <a
                  href="https://boxtalgia.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BUTTON} hover:bg-white`}
                >
                  try it live
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="contact"
          className="relative px-4 pt-24 pb-24 lg:px-[calc(104*var(--u))] lg:pt-[calc(150*var(--u))] lg:pb-[calc(130*var(--u))]"
        >
          <h2
            id="contact"
            className="font-hand text-[20cqw] leading-none lg:text-[length:calc(150*var(--u))]"
          >
            let’s talk!
          </h2>
          <p className="mt-3 font-display text-[clamp(16px,4.6cqw,24px)] lg:text-[length:max(calc(24*var(--u)),16px)]">
            seeking spring 2027 co-ops
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-[calc(28*var(--u))]">
            <a
              href={`mailto:${EMAIL}`}
              className={`${BUTTON} bg-navy text-mist hover:bg-black`}
            >
              email me
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} hover:bg-white`}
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
