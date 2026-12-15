"use client";

import { useId, useState, type ReactNode } from "react";

/** One-open-at-a-time accordion, styled like the homepage FAQ. Answers stay in the DOM for crawlers. */
export default function FaqAccordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t" style={{ borderColor: "var(--border)" }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.q} className="border-b" style={{ borderColor: "var(--border)" }}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-semibold leading-[1.5] transition-colors hover:text-[var(--blue-mid)]"
                style={{ color: "var(--text)" }}
              >
                {item.q}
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
            <div
              id={panelId}
              role="region"
              aria-label={item.q}
              hidden={!isOpen}
              className="max-w-[64ch] pb-[22px] text-[15px] leading-[1.7]"
              style={{ color: "var(--muted)" }}
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
