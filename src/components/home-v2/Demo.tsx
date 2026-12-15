"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "./client";
import { ArrowIcon, PrimaryCta, SectionLabel, SIGN_UP_URL } from "./primitives";

type DemoProps = { cloudName: string; publicId: string };

// Same Cloudinary player setup as components/home/DemoVideo; the window type
// declaration lives there.
export default function Demo({ cloudName, publicId }: DemoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<{ dispose?: () => void } | null>(null);

  useEffect(() => {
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
      <link rel="stylesheet" href="https://unpkg.com/cloudinary-video-player@2/dist/cld-video-player.min.css" />
      <Script src="https://unpkg.com/cloudinary-video-player@2/dist/cld-video-player.min.js" strategy="lazyOnload" />

      <section id="demo" className="px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel index="03">See it run</SectionLabel>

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
              <div className="aspect-video w-full">
                <video ref={videoRef} className="cld-video-player cld-fluid" playsInline aria-label="NoteDoctor.AI product demo" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
