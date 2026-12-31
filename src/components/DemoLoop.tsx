"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A silent looping clip that plays only while it is on screen. It downloads
 * when it first scrolls into view, stays still for visitors who prefer
 * reduced motion, and can always be paused.
 */
export default function DemoLoop({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Set once the visitor uses the button; scrolling then leaves it alone. */
  const wantsPlay = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (wantsPlay.current ?? !still.matches)) {
          // Rejected when the browser blocks autoplay (e.g. low power mode):
          // the poster and the play button are still there.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    wantsPlay.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative border border-ink bg-white shadow-card">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block aspect-video w-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause demo" : "Play demo"}
        className="block h-11 w-full cursor-pointer border-t border-ink lg:absolute lg:right-3 lg:bottom-3 lg:w-auto lg:border bg-paper px-4 text-[14px] transition-colors hover:bg-white"
      >
        {playing ? "pause" : "play"}
      </button>
    </div>
  );
}
