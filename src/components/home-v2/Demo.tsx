"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "./client";
import { ArrowIcon, PrimaryCta, SectionLabel, SIGN_UP_URL } from "./primitives";

// videoSrc: a 16:9 MP4 (the frame is 16:9). Without it the frame shows the
// poster with a "coming soon" line instead.
type DemoProps = { videoSrc?: string };

const POSTER = { light: "/images/product/demo-poster-light.webp", dark: "/images/product/demo-poster-dark.webp" };

export default function Demo({ videoSrc }: DemoProps) {
  return (
    <section id="demo" className="px-6 py-24" style={{ background: "var(--bg2)" }}>
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel>See it run</SectionLabel>

        <ScrollReveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <h2 className="m-0 max-w-[18ch] text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              Watch a prior authorization get drafted in under two minutes.
            </h2>
            <div>
              <PrimaryCta href={SIGN_UP_URL}>
                Run it on your next case
                <ArrowIcon />
              </PrimaryCta>
            </div>
          </div>

          <div
            className="overflow-hidden rounded-2xl border"
            style={{ background: "var(--bg-card)", borderColor: "var(--line-strong)", boxShadow: "0 0 60px rgba(59,130,246,0.15)" }}
          >
            {/* The 16:9 box is reserved up front, so nothing moves when the video starts. */}
            <div className="relative aspect-video w-full">
              {videoSrc ? <PosterPlayer src={videoSrc} /> : <ComingSoon />}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// The poster and play button stand in front of the video until someone presses
// play, so the page loads none of the video before then (preload="none").
// play() is called inside the click itself, which browsers count as the
// person's choice to play.
function PosterPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // Keyboard users land on the player's controls once it starts.
    if (started) videoRef.current?.focus();
  }, [started]);

  const start = () => {
    setStarted(true);
    videoRef.current?.play().catch(() => {
      // Playback was refused or failed to start: the controls are showing, so
      // the play button there still works.
    });
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={resolvedTheme === "dark" ? POSTER.dark : POSTER.light}
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-hidden={!started}
        aria-label="NoteDoctor.AI product demo"
        className="absolute inset-0 h-full w-full bg-black object-contain"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the NoteDoctor.AI demo video"
          className="group absolute inset-0 block w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none"
        >
          <PosterArt />
          <PlayDisc interactive />
        </button>
      )}
    </>
  );
}

// No video yet: the poster, a play mark that is only a picture, and a line that
// says the video is coming.
function ComingSoon() {
  return (
    <>
      <PosterArt />
      <PlayDisc />
      <p className="absolute inset-x-0 bottom-4 m-0 flex justify-center sm:bottom-7">
        <span
          className="rounded-full border px-3.5 py-1.5 text-[13px] leading-none"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--muted)" }}
        >
          Demo video coming soon
        </span>
      </p>
    </>
  );
}

const card = (pct: number) => `color-mix(in srgb, var(--bg-card) ${pct}%, transparent)`;
const SCRIM = `linear-gradient(to bottom, transparent 58%, ${card(88)} 100%), radial-gradient(ellipse at center, ${card(74)} 0%, ${card(42)} 45%, ${card(14)} 100%)`;

// The poster is a 16:9 crop of the real report screen (2336x1314), with a soft
// scrim in the card's own colour so the play button stands out.
function PosterArt() {
  const sizes = "(min-width: 1148px) 1098px, calc(100vw - 50px)";
  return (
    <>
      <Image src={POSTER.light} alt="" fill sizes={sizes} className="object-cover dark:hidden" />
      <Image src={POSTER.dark} alt="" fill sizes={sizes} className="hidden object-cover dark:block" />
      <span aria-hidden="true" className="absolute inset-0" style={{ background: SCRIM }} />
    </>
  );
}

function PlayDisc({ interactive = false }: { interactive?: boolean }) {
  const motion = interactive
    ? "transition-[transform,box-shadow,background-color] duration-200 group-hover:bg-[var(--cta-hover)] group-hover:shadow-[0_0_44px_rgba(59,130,246,0.5)] motion-safe:group-hover:scale-105 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[color:var(--blue-mid)]"
    : "";
  return (
    <span
      aria-hidden="true"
      className={`absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[var(--cta)] text-white shadow-[0_0_32px_rgba(59,130,246,0.35)] sm:h-[84px] sm:w-[84px] ${motion}`}
      style={{ borderColor: "color-mix(in srgb, var(--blue-mid) 50%, transparent)" }}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="ml-1 h-6 w-6 sm:h-7 sm:w-7">
        <path d="M7 4.5v15l12.5-7.5z" />
      </svg>
    </span>
  );
}
