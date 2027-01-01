import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import ProjectGallery from "@/components/ProjectGallery";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = { title: "Projects — Caitlin" };
export const viewport: Viewport = { themeColor: "#133a51" };

/** Logos floating on the water. Slots are in design px, used from lg up. */
const TOOLS = [
  { name: "Tailwind CSS", icon: "/home/tailwindcss.svg", x: 93, y: 3150, size: 176 },
  { name: "React", icon: "/home/react.svg", x: 790, y: 3040, size: 176, inset: "12.5% 2.19% 0.16% 0" },
  { name: "Figma", icon: "/home/figma.svg", x: 549, y: 3357, size: 176 },
  { name: "R", icon: "/home/r.svg", x: 36, y: 3462, size: 229 },
  { name: "Next.js", icon: "/home/nextjs.svg", x: 505, y: 3742, size: 176 },
  { name: "TypeScript", icon: "/home/typescript.svg", x: 1131, y: 3711, size: 176 },
];

/** Faint stars in the header: [x %, y %, radius in px, opacity]. */
const STARS = [
  [3, 62, 1, 0.35], [6, 88, 0.75, 0.25], [10, 48, 0.75, 0.3], [13, 74, 1.25, 0.4],
  [18, 20, 1, 0.3], [20, 91, 0.75, 0.3], [23, 55, 1, 0.35], [27, 11, 0.75, 0.25],
  [29, 80, 1, 0.3], [34, 24, 1.25, 0.4], [38, 90, 0.75, 0.3], [42, 9, 1, 0.3],
  [47, 82, 1.25, 0.35], [51, 19, 0.75, 0.3], [56, 93, 1, 0.3], [59, 8, 0.75, 0.3],
  [64, 78, 0.75, 0.3], [68, 26, 1, 0.25], [73, 88, 1.25, 0.4], [76, 50, 0.75, 0.3],
  [80, 70, 1, 0.35], [84, 42, 0.75, 0.25], [87, 92, 0.75, 0.3], [90, 60, 1.25, 0.4],
  [94, 14, 1, 0.3], [96, 79, 0.75, 0.3], [98, 40, 1, 0.3],
];

export default function Page() {
  // A project can list its demo video before the file is added; the popup
  // only plays it once it is really in /public.
  const projects = PROJECTS.map((p) => ({
    ...p,
    hasVideo:
      !!p.video && existsSync(path.join(process.cwd(), "public", p.video)),
  }));

  return (
    <div className="flex flex-1 flex-col bg-navy">
      {/* A 1512×4060 canvas in a centred column (see .page-canvas) over
          full-width art: mountains, then forest, then water. Below lg
          everything stacks and the art stretches behind it. overflow-clip rather than
          overflow-hidden: a hidden box can still be scrolled by the browser
          (e.g. to a #hash target), which cuts off the title. */}
      <main
        id="main"
        className="page-canvas @container relative overflow-clip bg-mist lg:h-[calc(4060*var(--u))]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
        <img
          src="/art/projects-background.svg"
          alt=""
          className="pointer-events-none absolute top-[5.7%] left-[-110%] block h-[100.91%] w-[320%] max-w-none lg:top-[calc(239*var(--u))] lg:left-[-26.6%] lg:h-[calc(4089*var(--u))] lg:w-[152.9%]"
        />

        <div className="relative bg-navy flex h-[calc(172px+11cqw)] items-center justify-center lg:h-[calc(390*var(--u))]">
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
            {STARS.map(([x, y, radius, opacity]) => (
              <circle key={x} cx={`${x}%`} cy={`${y}%`} r={radius} fill="white" opacity={opacity} />
            ))}
          </svg>
          <SiteNav logoClassName="text-logo" className="text-[#c5c5c5]" />
          <h1 className="relative font-display text-[14.2cqw] leading-[1.2] whitespace-nowrap text-[#d1d2d1] lg:text-[length:calc(142*var(--u))]">
            PROJECTS
          </h1>
        </div>

        <div className="lg:absolute lg:top-[calc(90*var(--u))] lg:bottom-0 lg:left-[calc(50%-756*var(--u))] lg:w-[calc(1512*var(--u))]">
          <ProjectGallery projects={projects} />

          <section aria-labelledby="tools" className="px-4 pt-20 pb-16 lg:p-0">
            <h2
              id="tools"
              className="relative font-display text-[14.2cqw] leading-normal text-white lg:absolute lg:top-[calc(3253*var(--u))] lg:left-[calc(977*var(--u))] lg:text-[length:calc(128*var(--u))]"
            >
              TOOLS
            </h2>
            <ul className="relative mt-6 grid grid-cols-3 place-items-center gap-8 lg:static lg:m-0 lg:block">
              {TOOLS.map((t) => (
                <li
                  key={t.name}
                  className="relative size-20 lg:absolute lg:top-[calc(var(--y)*var(--u))] lg:left-[calc(var(--x)*var(--u))] lg:size-[calc(var(--size)*var(--u))]"
                  style={
                    {
                      "--x": t.x,
                      "--y": t.y,
                      "--size": t.size,
                    } as React.CSSProperties
                  }
                >
                  <span className="absolute block" style={{ inset: t.inset ?? 0 }}>
                    <Image src={t.icon} alt={t.name} title={t.name} fill unoptimized />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <SiteFooter className="bg-navy text-mist" iconClassName="invert" />
    </div>
  );
}
