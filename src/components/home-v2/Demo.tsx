"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "./client";
import { ArrowIcon, PrimaryCta, SectionLabel, SIGN_UP_URL } from "./primitives";

// Pass cloudName and publicId to show the video. Without them the frame shows a
// placeholder and the Cloudinary player isn't loaded. The frame is 16:9, so the
// video should be too.
type DemoProps = { cloudName?: string; publicId?: string };

// Same Cloudinary player setup as components/home/DemoVideo; the window type
// declaration lives there.
export default function Demo({ cloudName, publicId }: DemoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<{ dispose?: () => void } | null>(null);
  const hasVideo = Boolean(cloudName && publicId);

  useEffect(() => {
    if (!cloudName || !publicId) return;
    let cancelled = false;
    const init = () => {
      if (cancelled || !videoRef.current || !window.cloudinary) return;
      playerRef.current = window.cloudinary.videoPlayer(videoRef.current, {
        cloud_name: cloudName,
        publicId,
        autoplayMode: "on-scroll",
        muted: true,
        showJumpControls: true,
        pictureInPictureToggle: true,
        fluid: true,
        controls: true,
        title: "NoteDoctor.AI",
        posterOptions: { url: `https://res.cloudinary.com/${cloudName}/video/upload/f_jpg,so_25p/${publicId}` },
      });
    };
    const interval = window.setInterval(() => {
      if (window.cloudinary) {
        window.clearInterval(interval);
        init();
      }
    }, 100);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      playerRef.current?.dispose?.();
    };
  }, [cloudName, publicId]);

  return (
    <>
      {hasVideo && (
        <>
          <link rel="stylesheet" href="https://unpkg.com/cloudinary-video-player@2/dist/cld-video-player.min.css" />
          <Script src="https://unpkg.com/cloudinary-video-player@2/dist/cld-video-player.min.js" strategy="lazyOnload" />
        </>
      )}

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
              {/* Reserve the 16:9 box so the page doesn't jump when the player loads. */}
              <div className="relative aspect-video w-full">
                {hasVideo ? (
                  <video ref={videoRef} className="cld-video-player cld-fluid" playsInline aria-label="NoteDoctor.AI product demo" />
                ) : (
                  <VideoPlaceholder />
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

const card = (pct: number) => `color-mix(in srgb, var(--bg-card) ${pct}%, transparent)`;
const SCRIM = `linear-gradient(to bottom, transparent 58%, ${card(88)} 100%), radial-gradient(ellipse at center, ${card(74)} 0%, ${card(42)} 45%, ${card(14)} 100%)`;

// Stands in for the video until it's ready: a poster (a 16:9 crop of the real
// report screen, 2336x1314), a play mark that is only a picture since nothing
// plays yet, and a line that says so.
function VideoPlaceholder() {
  const sizes = "(min-width: 1148px) 1098px, calc(100vw - 50px)";
  return (
    <>
      <Image src="/images/product/demo-poster-light.webp" alt="" fill sizes={sizes} className="object-cover dark:hidden" />
      <Image src="/images/product/demo-poster-dark.webp" alt="" fill sizes={sizes} className="hidden object-cover dark:block" />
      {/* Softens the poster around the play mark and behind the caption, in the card's own colour. */}
      <span aria-hidden="true" className="absolute inset-0" style={{ background: SCRIM }} />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[var(--cta)] text-white shadow-[0_0_32px_rgba(59,130,246,0.35)] sm:h-[84px] sm:w-[84px]"
        style={{ borderColor: "color-mix(in srgb, var(--blue-mid) 50%, transparent)" }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="ml-1 h-6 w-6 sm:h-7 sm:w-7">
          <path d="M7 4.5v15l12.5-7.5z" />
        </svg>
      </span>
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
