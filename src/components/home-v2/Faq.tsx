"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { faqs } from "@/components/home/faqs";
import { ScrollReveal } from "./client";
import { SectionLabel } from "./primitives";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="px-6 py-24" style={{ background: "var(--bg2)" }}>
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel index="07">Questions</SectionLabel>

        <ScrollReveal className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <h2 className="m-0 text-[clamp(32px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              Before you sign up
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65]" style={{ color: "var(--muted)" }}>
              What NoteDoctor.AI checks, what it needs from you, and what it costs.
            </p>
            <p className="mt-5 text-[15px]">
              <Link href="#contact" className="font-semibold no-underline" style={{ color: "var(--blue-mid)" }}>
                Still deciding? Talk to us →
              </Link>
            </p>
          </div>

          <div className="border-t" style={{ borderColor: "var(--border)" }}>
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              return (
                <div key={faq.q} className="border-b" style={{ borderColor: "var(--border)" }}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-semibold leading-[1.5] transition-colors hover:text-[var(--blue-mid)]"
                      style={{ color: "var(--text)" }}
                    >
                      {faq.q}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 shrink-0 transition-transform duration-200"
                        style={{ color: isOpen ? "var(--blue-mid)" : "var(--muted)", transform: isOpen ? "rotate(180deg)" : "none" }}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </h3>
                  {/* Always in the DOM, so crawlers and find-in-page see every answer. */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={faq.q}
                    hidden={!isOpen}
                    className="max-w-[64ch] pb-[22px] text-[15px] leading-[1.7]"
                    style={{ color: "var(--muted)" }}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
