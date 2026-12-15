import Image from "next/image";
import { Magnetic } from "./client";
import { ArrowIcon, GhostCta, PlayIcon, PrimaryCta, SIGN_UP_URL } from "./primitives";
import { proof, showPlaceholders } from "./proof";

// A real capture of the app's report view, run on a fictional test case (no patient data).
// One capture per theme, so the product shot matches the page around it.
const REPORT_ALT =
  "NoteDoctor.AI report summary for a lumbar spine MRI request. Verdict: potentially supported by objective neurologic deficit. Determination: conditional. Five steps to strengthen the request before it goes to the payer.";
const REPORT_SIZES = "(min-width: 1248px) 1200px, calc(100vw - 48px)";

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 flex-none">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function Hero() {
  // overflow-clip, not overflow-hidden: hidden would make the section a scroll
  // container, and the product shot's scroll-driven tilt would never move.
  return (
    <section className="relative overflow-clip px-6 py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="nd-drift pointer-events-none absolute -right-56 -top-36 h-[620px] w-[900px]"
        style={{ background: "radial-gradient(ellipse at 50% 45%, var(--blue-glow) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="nd-drift pointer-events-none absolute left-1/2 top-[460px] h-[820px] w-[1280px] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse at 50% 40%, var(--blue-glow) 0%, transparent 66%)" }}
      />

      <div className="relative mx-auto max-w-[1200px]">
        <p className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--blue)", boxShadow: "0 0 6px var(--blue)" }} />
          AI prior authorization screening
        </p>

        <h1 className="mt-6 text-[clamp(40px,5.2vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
          Find the gaps in a prior authorization{" "}
          <span className="block bg-gradient-to-br from-[var(--grad-from)] to-[var(--grad-to)] bg-clip-text text-transparent">
            before the payer does.
          </span>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <p className="m-0 min-w-0 max-w-[600px] flex-[1_1_460px] text-[18px] leading-[1.6] sm:text-[19px]" style={{ color: "var(--muted)" }}>
            NoteDoctor.AI checks each request against Medicare NCDs and LCDs and the payer&apos;s own medical policy,
            then tells you which criteria you meet and what documentation is still missing — in about a minute.
          </p>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <PrimaryCta href={SIGN_UP_URL}>
                  Get started
                  <ArrowIcon />
                </PrimaryCta>
              </Magnetic>
              <GhostCta href="#demo">
                <PlayIcon />
                Watch the demo
              </GhostCta>
            </div>
            <p className="mt-3.5 text-[13.5px]" style={{ color: "var(--muted)" }}>
              $25 a month. Cancel anytime.
            </p>
          </div>
        </div>

        {proof.heroLine ? (
          <p className="mt-7 text-[14px] font-medium">{proof.heroLine}</p>
        ) : (
          showPlaceholders && (
            <p className="mt-7 inline-flex rounded-lg border border-dashed px-3 py-2 font-mono text-[12px]" style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}>
              [REAL PROOF — e.g. “Used by N practices” or screenings run, from app data]
            </p>
          )
        )}

        <figure className="m-0 mt-16">
          <div
            className="nd-tilt nd-zoom overflow-hidden rounded-[14px] border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--line-strong)",
              boxShadow: "0 40px 120px -48px rgba(59,130,246,0.45), var(--shadow-lift)",
            }}
          >
            <div className="flex items-center gap-4 border-b px-3.5 py-2.5" style={{ borderColor: "var(--border)" }}>
              <span aria-hidden="true" className="flex w-[52px] flex-none gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="flex min-w-0 flex-1 justify-center">
                <span
                  className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-[7px] px-3.5 py-[5px] font-mono text-[12px]"
                  style={{ background: "var(--surface-strong)", color: "var(--muted)" }}
                >
                  <LockIcon />
                  <span className="truncate">app.notedoctor.ai/protected/preAuth</span>
                </span>
              </span>
              <span aria-hidden="true" className="w-[52px] flex-none" />
            </div>
            <Image
              src="/images/product/report-summary-light.webp"
              alt={REPORT_ALT}
              width={2600}
              height={1316}
              sizes={REPORT_SIZES}
              priority
              className="block h-auto w-full dark:hidden"
            />
            <Image
              src="/images/product/report-summary-dark.webp"
              alt={REPORT_ALT}
              width={2600}
              height={1316}
              sizes={REPORT_SIZES}
              loading="lazy"
              className="hidden h-auto w-full dark:block"
            />
          </div>
          <figcaption className="mt-3.5 flex flex-wrap justify-between gap-x-6 gap-y-1.5 font-mono text-[11.5px] tracking-[0.04em]" style={{ color: "var(--muted)" }}>
            <span>From the app — report summary for a lumbar spine MRI request, commercial guidelines.</span>
            <span>Fictional test case. No patient data.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
