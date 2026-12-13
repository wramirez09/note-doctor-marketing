"use client";

import { useState } from "react";
import Contact from "@/components/ForYou/Contact";
import HealthSystems from "@/components/ForYou/HealthSystems";
import Physicians from "@/components/ForYou/Physicians";
import Problem from "@/components/ForYou/Problem";
import { Reveal } from "@/components/motion/Reveal";

const TABS = [
  { id: "healthcare", label: "For Healthcare" },
  { id: "physicians", label: "For Physicians" },
  { id: "systems", label: "For Health Systems" },
];

export default function ForYouContent() {
  const [active, setActive] = useState("healthcare");

  const tabs = (
    <div
      role="tablist"
      aria-label="Choose your role"
      className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-ink/[0.07] bg-surface"
    >
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          onClick={() => setActive(t.id)}
          className={`px-6 py-2.5 rounded-[9px] text-sm font-medium transition-all cursor-pointer border-none font-sans
            ${active === t.id
              ? "bg-blue-500 text-white font-semibold shadow-[0_4px_20px_rgba(59,130,246,0.3)]"
              : "bg-transparent text-[var(--muted)] hover:text-ink"}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );

  return (
    <main className="relative z-10">
      <section className="relative text-center px-6 pt-24 pb-12 overflow-hidden">
        <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-[radial-gradient(ellipse_at_50%_30%,rgba(59,130,246,0.2)_0%,transparent_70%)]" />

        <Reveal immediate>
          <div className="inline-block text-[12px] font-semibold tracking-[.12em] uppercase underline decoration-2 underline-offset-[6px] mb-7" style={{ color: "var(--blue-mid)", textDecorationColor: "rgba(59,130,246,0.45)" }}>
            Built for Every Stakeholder
          </div>
        </Reveal>

        <Reveal immediate delay={0.12}>
          <h1 className="text-[clamp(38px,5vw,66px)] font-extrabold leading-[1.09] tracking-[-0.03em] max-w-[820px] mx-auto mb-5">
            The Right Tool for{" "}
            <span className="bg-gradient-to-br from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Your Role in Healthcare
            </span>
          </h1>
        </Reveal>

        <Reveal immediate delay={0.24}>
          <p className="text-[17px] leading-[1.7] max-w-[540px] mx-auto text-[var(--muted)]">
            Whether you&apos;re a physician, practice administrator, or health system leader — NoteDoctor.AI eliminates prior authorization friction for everyone.
          </p>
        </Reveal>
      </section>

      {/* The role switcher sits at the top of the section it switches. */}
      {active === "healthcare" && <Problem tabs={tabs} />}
      {active === "physicians" && <Physicians tabs={tabs} />}
      {active === "systems" && <HealthSystems tabs={tabs} />}

      <Contact />
    </main>
  );
}
