"use client";

import type { ReactNode } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const SearchIcon = () => (
  <svg className="w-4 h-4 stroke-accent" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
  </svg>
);

const WorkflowIcon = () => (
  <svg className="w-4 h-4 stroke-accent" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3l4 4-4 4" /><path d="M3 7h18" /><path d="M7 21l-4-4 4-4" /><path d="M21 17H3" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-4 h-4 stroke-accent" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-4 h-4 stroke-accent" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const impactStats = [
  {
    num: "93%",
    label: "of physicians say prior auth causes care delays",
    body: "Nearly every physician in practice today has seen authorization hold up medically necessary treatment.",
  },
  {
    num: "82%",
    label: "report it leads to treatment abandonment",
    body: "When approvals take too long, patients give up — leaving conditions unmanaged and outcomes worse.",
  },
  {
    num: "29%",
    label: "have seen it result in a serious adverse event, including death",
    body: "More than one in four physicians has personally witnessed a patient harmed — or killed — by authorization delay.",
    source: { text: "Harnessing informatics's power to cut physician burdens", href: "https://www.ama-assn.org/practice-management/prior-authorization/harnessing-informatics-power-cut-physician-burdens" },
  },
  {
    num: "89%",
    label: "confirm prior auth fuels physician burnout",
    body: "The administrative burden of prior auth is one of the leading drivers pushing physicians out of practice.",
    source: { text: "Fixing prior auth: Nearly 40 per authorization a week is too many", href: "https://www.ama-assn.org/practice-management/prior-authorization/fixing-prior-auth-nearly-40-prior-authorizations-week-way" },
  },
];

const benefits = [
  { icon: SearchIcon, title: "Clarity upfront", body: "Know exactly what documentation is required before you submit — no guesswork, no callbacks." },
  { icon: WorkflowIcon, title: "Smarter workflows", body: "Reduce denials and avoid the endless appeals cycle that wastes staff time and delays care." },
  { icon: BoltIcon, title: "Faster approvals", body: "Move patients to treatment sooner by catching documentation gaps before submission, not after denial." },
  { icon: ShieldIcon, title: "Physician protection", body: "Cut burnout by reducing the administrative burden that pushes good physicians out of practice." },
];

/** `tabs` is the For You role switcher, shown at the top of this section. */
export default function Problem({ tabs }: { tabs?: ReactNode }) {
  return (
    <>
      <section className="py-20 px-6 bg-canvas-alt">
        <div className="max-w-[1100px] mx-auto">
          {tabs && <div className="mb-12">{tabs}</div>}
          <Reveal>
            <p className="text-xs font-semibold tracking-[.12em] uppercase text-accent mb-3.5">The Impact on Healthcare</p>
            <h2 className="text-[clamp(26px,3vw,42px)] font-extrabold tracking-[-0.025em] leading-[1.12] mb-3">Prior Authorization Is Harming Patients</h2>
            <p className="text-base leading-[1.65] text-[var(--muted)] max-w-[540px]">The data is unambiguous. Administrative delays aren&apos;t just inconvenient — they lead to real clinical harm.</p>
          </Reveal>

          <Reveal className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-px rounded-2xl overflow-hidden bg-ink/[0.07]">
            {impactStats.map((s) => (
              <div key={s.num} className="bg-surface p-10">
                <div className="text-[42px] font-extrabold tracking-[-0.03em] leading-none mb-2 text-accent">{s.num}</div>
                <div className="text-base font-semibold mb-1.5">{s.label}</div>
                <div className="text-[13.5px] text-[var(--muted)] leading-relaxed">{s.body}</div>
                {s.source && (
                  <a href={s.source.href} target="_blank" rel="noopener noreferrer"
                    className="inline-block mt-3 text-[11px] text-[var(--faint)] leading-relaxed hover:text-ink/40 transition-colors">
                    {s.source.text}
                  </a>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-[1100px] mx-auto">
          <Reveal>
            <p className="text-xs font-semibold tracking-[.12em] uppercase text-accent mb-3.5">The Bigger Picture</p>
            <h2 className="text-[clamp(26px,3vw,42px)] font-extrabold tracking-[-0.025em] leading-[1.12] mb-8">Why This Matters</h2>
          </Reveal>

          <Reveal className="relative bg-surface border border-ink/[0.07] rounded-2xl px-14 py-14 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_70%)]" />
            <blockquote className="relative z-10 text-xl font-semibold leading-[1.55] max-w-[680px] mb-5">
              Insurers claim success by cutting costs, but often at the expense of care. A 2023 investigation revealed{" "}
              <span className="text-accent">AI-driven instant claim rejections — more than 300,000 denials in two months</span>{" "}
              — without patient files ever being reviewed. This isn&apos;t efficiency. This is harm disguised as savings.
            </blockquote>
            <cite className="text-[11px] text-[var(--faint)] not-italic">
              From: Standing Up to Prior Authorization —{" "}
              <a href="https://ashpublications.org/ashclinicalnews/news/7981/Standing-Up-to-Prior-Authorization"
                target="_blank" rel="noopener noreferrer" className="hover:text-ink/40 transition-colors">ashpublications.org</a>
            </cite>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-6 bg-canvas-alt">
        <div className="max-w-[1100px] mx-auto">
          <Reveal>
            <p className="text-xs font-semibold tracking-[.12em] uppercase text-accent mb-3.5">How NoteDoctor.AI Helps</p>
            <h2 className="text-[clamp(26px,3vw,42px)] font-extrabold tracking-[-0.025em] leading-[1.12] mb-3">Turning the System in Your Favor</h2>
            <p className="text-base leading-[1.65] text-[var(--muted)] max-w-[540px]">We give providers the tools to navigate prior authorization the right way — the first time.</p>
          </Reveal>

          <RevealGroup className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((b) => (
              <RevealItem key={b.title} className="flex gap-4 items-start">
                <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-blue-500/10 border border-blue-500/25">
                  <b.icon />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold tracking-[-0.01em] mb-1">{b.title}</h3>
                  <p className="text-[13.5px] text-[var(--muted)] leading-relaxed">{b.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
