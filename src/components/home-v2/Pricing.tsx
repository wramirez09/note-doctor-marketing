import Link from "next/link";
import { ScrollReveal } from "./client";
import { PrimaryCta, SectionLabel, SIGN_UP_URL, Tick } from "./primitives";

// Keep in step with /pricing (PricingContent) and the JSON-LD offer in app/(site)/page.tsx.
// One flat plan; production has no free tier.
const PRICE = 25;

const included = [
  "AI-driven prior authorization screening",
  "Denial-risk flags before submission",
  "Clinical documentation gap detection",
  "PDF export",
  "API and MCP access",
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24" style={{ background: "var(--bg2)" }}>
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel index="05">Pricing</SectionLabel>

        <ScrollReveal className="grid items-center gap-14 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <h2 className="m-0 text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
              One plan. Everything included.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65]" style={{ color: "var(--muted)" }}>
              NoteDoctor Pro is a flat ${PRICE} a month, with API and MCP access included.
            </p>
            <div className="mt-9 max-w-[46ch] border-t pt-6" style={{ borderColor: "var(--border)" }}>
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                For health systems
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.6]">
                High-volume practices and health systems with custom integration and dedicated support needs can ask
                about Enterprise.
              </p>
              <Link href="#contact" className="mt-3 inline-block text-[15px] font-semibold no-underline" style={{ color: "var(--blue-mid)" }}>
                Contact sales →
              </Link>
            </div>
          </div>

          <div
            className="rounded-[18px] border p-9 shadow-[0_0_0_1px_var(--blue),0_12px_48px_var(--blue-glow)] hover:shadow-[0_0_0_1px_var(--blue),0_20px_80px_var(--blue-glow)] motion-safe:transition-shadow motion-safe:duration-300"
            style={{ background: "var(--featured-bg)", borderColor: "var(--blue)" }}
          >
            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
              NoteDoctor Pro
            </p>
            <p className="m-0 mt-3.5 flex items-baseline gap-1.5">
              <span className="text-[64px] font-extrabold leading-none tracking-[-0.04em]">${PRICE}</span>
              <span className="text-[16px]" style={{ color: "var(--muted)" }}>
                / month
              </span>
            </p>

            <ul className="m-0 mt-7 flex list-none flex-col gap-3 border-t p-0 pt-6" style={{ borderColor: "var(--border)" }}>
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                  <Tick tone="blue" />
                  {item}
                </li>
              ))}
            </ul>

            <PrimaryCta href={SIGN_UP_URL} block className="mt-7">
              Get started
            </PrimaryCta>
            <p className="mt-3.5 text-center text-[13px]" style={{ color: "var(--muted)" }}>
              All prices in USD. Cancel anytime.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
