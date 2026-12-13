"use client";

import { useState } from "react";
import React from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { faqs } from "./faqs";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 px-6" id="faq" style={{ background: "var(--bg2)" }}>
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-20 items-start">

        {/* Sidebar */}
        <Reveal>
          <p className="text-[12px] font-semibold tracking-[.12em] uppercase mb-3.5" style={{ color: "var(--blue-mid)" }}>
            FAQ
          </p>
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold tracking-[-0.025em] leading-[1.12] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] leading-[1.65]" style={{ color: "var(--muted)" }}>
            Everything you need to know about prior authorization screening with NoteDoctor.AI.
          </p>
        </Reveal>

        {/* Accordion */}
        <RevealGroup stagger={0.06}>
          {faqs.map((faq, i) => (
            <RevealItem key={i} className="border-b" style={{ borderColor: "var(--border)" }}>
              {i === 0 && <div className="border-t" style={{ borderColor: "var(--border)" }} />}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left text-[15px] font-medium transition-colors hover:text-accent"
                style={{ color: "var(--text)" }}
              >
                {faq.q}
                <svg
                  className="shrink-0 w-5 h-5 transition-transform duration-200"
                  style={{
                    color: open === i ? "var(--blue-mid)" : "var(--muted)",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className="overflow-hidden transition-all duration-300 text-[14px] leading-[1.7]"
                style={{
                  maxHeight: open === i ? "600px" : "0px",
                  paddingBottom: open === i ? "20px" : "0px",
                  color: "var(--muted)",
                }}
              >
                {faq.a}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
