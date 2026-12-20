import type { CSSProperties } from "react";
import { PlayOnView, ScrollReveal } from "./client";
import { SectionLabel } from "./primitives";

const KFF_URL =
  "https://www.kff.org/medicare/issue-brief/nearly-50-million-prior-authorization-requests-were-sent-to-medicare-advantage-insurers-in-2023/";
const AMA_URL =
  "https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians";

type Step = { label: string; sub?: string; tone?: "quiet" | "warn" };

const without: Step[] = [
  { label: "Submit the request" },
  { label: "Wait on the payer", tone: "quiet" },
  { label: "⚠ Denied: documentation missing", tone: "warn" },
  { label: "Pull the notes, file the appeal" },
  { label: "Wait again", tone: "quiet" },
  { label: "Approved — weeks later" },
];

const withScreen: Step[] = [
  { label: "Screen the case", sub: "about a minute" },
  { label: "Add the missing note" },
  { label: "Submit once" },
  { label: "Decision" },
];

/**
 * One row of the comparison. Vertical below md (a line down the left), a
 * horizontal rail from md up. The "with" row only fills four of six columns,
 * so the difference in length is the argument.
 */
function Rail({ label, steps, accent }: { label: string; steps: Step[]; accent?: boolean }) {
  const line = accent ? "rgba(96,165,250,0.7)" : "var(--line-strong)";
  const node = accent
    ? { background: "var(--blue)", borderColor: "var(--blue-mid)" }
    : { background: "var(--bg2)", borderColor: "var(--line-strong)" };

  return (
    <div
      className={`grid gap-6 border-b py-8 md:grid-cols-[170px_1fr] ${accent ? "nd-row-b" : ""}`}
      style={{ borderColor: "var(--border)", "--rail-ms": accent ? "930ms" : "1400ms" } as CSSProperties}
    >
      <p className="m-0 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: accent ? "var(--blue-mid)" : "var(--muted)" }}>
        {label}
      </p>
      <div className="md:grid md:grid-cols-6 md:gap-x-4">
        <div className={`nd-rail relative ${accent ? "nd-rail-short md:col-span-4" : "md:col-span-6"}`}>
          <span aria-hidden="true" className="nd-rail-line absolute left-0 right-0 top-[6px] hidden h-px md:block" style={{ background: line }} />
          <ol
            className={`relative m-0 flex list-none flex-col gap-6 border-l p-0 pl-6 md:grid md:gap-x-4 md:border-l-0 md:pl-0 ${accent ? "md:grid-cols-4" : "md:grid-cols-6"}`}
            style={{ borderColor: line }}
          >
            {steps.map((s, i) => {
              const warn = s.tone === "warn";
              return (
                <li key={s.label} className="relative">
                  <span
                    aria-hidden="true"
                    className="nd-rail-dot absolute -left-[31px] top-1 block h-[13px] w-[13px] rounded-full border md:static md:mb-3.5"
                    style={
                      {
                        ...(warn
                          ? { background: "linear-gradient(var(--warn-dim), var(--warn-dim)), var(--bg2)", borderColor: "var(--warn)" }
                          : node),
                        "--i": i,
                      } as CSSProperties
                    }
                  />
                  <span
                    className="block text-[13.5px] leading-[1.45]"
                    style={{ color: warn ? "var(--warn)" : s.tone === "quiet" ? "var(--muted)" : "var(--text)" }}
                  >
                    {s.label}
                  </span>
                  {s.sub && (
                    <span className="mt-0.5 block font-mono text-[11px]" style={{ color: "var(--blue-mid)" }}>
                      {s.sub}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        {accent && (
          <p className="nd-tl-note m-0 mt-6 font-mono text-[11px] uppercase tracking-[0.08em] md:col-span-2 md:mt-0" style={{ color: "var(--blue-mid)" }}>
            → the rest of the line is time back
          </p>
        )}
      </div>
    </div>
  );
}

export default function Problem() {
  return (
    <section className="px-6 py-24" style={{ background: "var(--bg2)" }}>
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel>The problem</SectionLabel>

        <ScrollReveal className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <h2 className="m-0 text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              Most denials aren&apos;t about medical necessity.{" "}
              <span style={{ color: "var(--muted)" }}>They&apos;re about a missing note.</span>
            </h2>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.65]" style={{ color: "var(--muted)" }}>
              When a request goes out incomplete, the denial letter is how you find out — and the appeal restarts the
              clock. When those denials are appealed, most are reversed: the care was justified all along.
            </p>
          </div>
          <div>
            <p className="m-0 text-[clamp(96px,11vw,160px)] font-extrabold leading-[0.9] tracking-[-0.06em]" style={{ color: "var(--blue-mid)" }}>
              80%
            </p>
            <p className="mt-[18px] max-w-[30ch] text-[15px] leading-[1.55]">
              of appealed Medicare Advantage denials were overturned, 2019–2023.
            </p>
            <p className="mt-2 text-[12px]" style={{ color: "var(--muted)" }}>
              Source:{" "}
              <a href={KFF_URL} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--muted)" }}>
                KFF, 2023
              </a>
            </p>
          </div>
        </ScrollReveal>

        {/* The timelines wait for the middle of the screen, then play one after the other. On large
            screens they hold there (pinned) while they play; see "Problem timelines" in index.css. */}
        <div className="nd-pin">
          <div className="nd-pin-stage">
            <PlayOnView className="nd-rails mt-[72px] border-t" style={{ borderColor: "var(--border)" }}>
              <Rail label="Without a screen" steps={without} />
              <Rail label="With NoteDoctor.AI" steps={withScreen} accent />
            </PlayOnView>
          </div>
        </div>

        <ScrollReveal className="mt-14 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2" style={{ background: "var(--border)" }}>
          <div className="px-8 py-7" style={{ background: "var(--bg-card)" }}>
            <p className="m-0 text-[32px] font-extrabold leading-none tracking-[-0.03em]" style={{ color: "var(--blue-mid)" }}>
              ~50M
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.55]">Medicare Advantage prior authorization requests in 2023</p>
            <p className="mt-1.5 text-[12px]" style={{ color: "var(--muted)" }}>
              <a href={KFF_URL} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--muted)" }}>
                KFF, 2023
              </a>
            </p>
          </div>
          <div className="px-8 py-7" style={{ background: "var(--bg-card)" }}>
            <p className="m-0 text-[32px] font-extrabold leading-none tracking-[-0.03em]" style={{ color: "var(--blue-mid)" }}>
              13 hrs
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.55]">of physician and staff time spent on prior auth every week</p>
            <p className="mt-1.5 text-[12px]" style={{ color: "var(--muted)" }}>
              <a href={AMA_URL} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--muted)" }}>
                AMA Prior Authorization Physician Survey, 2025
              </a>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
