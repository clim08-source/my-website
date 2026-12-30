import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export default function ComingSoon({ section }: { section: string }) {
  return (
    <div className="@container relative flex flex-1 flex-col overflow-clip bg-mist text-black">
      <SiteNav />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG stretched to its design slot */}
      <img
        src="/art/mountains.svg"
        alt=""
        className="pointer-events-none absolute top-[38%] left-[-10%] block h-[107%] w-[128%] max-w-none"
      />
      <main
        id="main"
        className="relative flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center"
      >
        <p className="font-display text-[clamp(36px,9cqw,136px)] leading-none text-navy uppercase">
          {section}
        </p>
        <h1 className="animate-word-in font-hand text-[clamp(48px,8cqw,112px)] leading-none">
          coming soon!
        </h1>
        <Link
          href="/"
          className="mt-6 text-[18px] underline underline-offset-4 hover:decoration-2"
        >
          ← back home
        </Link>
      </main>
    </div>
  );
}
