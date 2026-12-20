import Image from "next/image";
import { ScrollReveal } from "./client";
import { SectionLabel } from "./primitives";

const OVERVIEW_ALT =
  "NoteDoctor.AI report overview for a lumbar spine MRI request: likely supportable with objective neurologic deficit, commercial guidelines, CPT 72148, ICD-10 M54.16";

const steps = [
  {
    num: "01",
    title: "Describe the case",
    body: "The service, the diagnosis, the payer and plan, and what's already been tried. Clinical details only — it doesn't need names or member IDs.",
  },
  {
    num: "02",
    title: "It researches the rules",
    body: "NoteDoctor.AI reads the Medicare NCDs, LCDs and coverage articles that apply, plus the payer's own medical policy, and checks every criterion against your note.",
  },
  {
    num: "03",
    title: "Act on the determination",
    body: "Whether prior auth is required, which criteria are met, the CPT and ICD-10 codes, and what documentation is missing. Fix the note, export a PDF, submit.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="px-6 py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel>How it works</SectionLabel>

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="m-0 text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              Screen it. Fix it. Submit it once.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65]" style={{ color: "var(--muted)" }}>
              Three steps between a chart note and a request the payer can approve the first time.
            </p>
            <ol className="m-0 mt-12 flex list-none flex-col border-l p-0" style={{ borderColor: "var(--line-strong)" }}>
              {steps.map((s, i) => (
                <li key={s.num} className={`pl-7 ${i < steps.length - 1 ? "pb-9" : ""}`}>
                  <span className="font-mono text-[12px] tracking-[0.08em]" style={{ color: "var(--blue-mid)" }}>
                    {s.num}
                  </span>
                  <h3 className="mt-2 text-[20px] font-bold tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          {/* Sticky on wide screens so the product stays in view while the steps scroll. */}
          <figure className="m-0 lg:sticky lg:top-28">
            <div
              className="nd-zoom overflow-hidden rounded-[14px] border"
              style={{ background: "var(--bg-card)", borderColor: "var(--line-strong)", boxShadow: "var(--shadow-lift)" }}
            >
              <div className="flex items-center gap-1.5 border-b px-3.5 py-[11px]" style={{ borderColor: "var(--border)" }}>
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-[12px]" style={{ color: "var(--muted)" }}>
                  NoteDoctor.AI — Report
                </span>
              </div>
              {/* The same report as the hero, one capture per theme. */}
              <Image
                src="/images/product/report-overview-light.webp"
                alt={OVERVIEW_ALT}
                width={1440}
                height={772}
                loading="lazy"
                className="block h-auto w-full dark:hidden"
              />
              <Image
                src="/images/product/report-overview-dark.webp"
                alt={OVERVIEW_ALT}
                width={1440}
                height={772}
                loading="lazy"
                className="hidden h-auto w-full dark:block"
              />
            </div>
            <figcaption className="mt-3.5 font-mono text-[11.5px] tracking-[0.04em]" style={{ color: "var(--muted)" }}>
              From the app — the overview from the same lumbar spine MRI report.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
