import Link from "next/link";
import { MCP_ENDPOINT_URL, MCP_GUIDE_URL, DEVELOPERS_URL } from "@/config/apiLaunch";
import { FollowGlow, ScrollReveal } from "./client";
import { SectionLabel } from "./primitives";

// isolate keeps each card's glow (z-index -10) above the card's own background.
const tileStatic = "relative isolate flex min-h-[300px] flex-col overflow-hidden rounded-2xl border p-9";
const tileBase = `group ${tileStatic} no-underline transition-[border-color,transform] duration-200 hover:border-[var(--blue-border)] motion-safe:hover:-translate-y-0.5`;

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="relative font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
      {children}
    </span>
  );
}

function More({ children }: { children: string }) {
  return (
    <span className="relative mt-auto pt-7 text-[14.5px] font-semibold" style={{ color: "var(--blue-mid)" }}>
      {children} <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
    </span>
  );
}

export default function Roles() {
  const tile = { background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text)" };

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel>Who it&apos;s for</SectionLabel>
        <h2 className="m-0 max-w-[20ch] text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
          Built for whoever handles the prior auth.
        </h2>

        {/* Bento: 7/5 then 5/7, so the two rows don't line up into a plain grid. */}
        {/* One glow follows the pointer across all four cards; see FollowGlow. */}
        <ScrollReveal className="mt-12 grid gap-4 lg:grid-cols-12">
          <Link href="/for-you/" className={`${tileBase} lg:col-span-7`} style={tile}>
            <FollowGlow />
            <Eyebrow>Physicians</Eyebrow>
            <span className="relative mt-4 block max-w-[22ch] text-[28px] font-bold leading-[1.2] tracking-[-0.02em]">
              Know what the payer needs while the patient is still in the room.
            </span>
            <span className="relative mt-3.5 block max-w-[48ch] text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Screen the order at the point of care and document the right things the first time, instead of
              reconstructing them for an appeal.
            </span>
            <More>For physicians</More>
          </Link>

          <Link href="/for-you/" className={`${tileBase} lg:col-span-5`} style={tile}>
            <FollowGlow rest="hidden" />
            <Eyebrow>Practice administrators &amp; billing</Eyebrow>
            <span className="mt-4 block text-[24px] font-bold leading-[1.25] tracking-[-0.02em]">
              One checklist per request. Fewer resubmissions.
            </span>
            <span className="mt-3.5 block text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Every screening ends in a documentation checklist, so the packet goes out complete.
            </span>
            <More>For your team</More>
          </Link>

          <Link href="#contact" className={`${tileBase} lg:col-span-5`} style={tile}>
            <FollowGlow rest="hidden" />
            <Eyebrow>Health systems</Eyebrow>
            <span className="mt-4 block text-[24px] font-bold leading-[1.25] tracking-[-0.02em]">
              Standardize screening across departments.
            </span>
            <span className="mt-3.5 block text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Enterprise plans include EHR integration, dedicated account management, SLA guarantees and volume pricing.
            </span>
            <More>Talk to us</More>
          </Link>

          <div className={`${tileStatic} lg:col-span-7`} style={tile}>
            <FollowGlow rest="hidden" />
            <Eyebrow>Developers</Eyebrow>
            <span className="mt-4 block max-w-[26ch] text-[24px] font-bold leading-[1.25] tracking-[-0.02em]">
              The same engine, as an API or an MCP server.
            </span>
            <span className="mt-3.5 block max-w-[52ch] text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Run screenings from your EHR or internal tools with scoped keys, or connect Claude, Cursor or any MCP client.
            </span>
            <code
              className="midnight mt-5 block overflow-x-auto whitespace-nowrap rounded-[10px] border px-3.5 py-3 font-mono text-[12px] leading-[1.6]"
              style={{ background: "var(--code-bg)", borderColor: "var(--border)" }}
            >
              claude mcp add --transport http <span style={{ color: "var(--blue-mid)" }}>notedoctor</span> {MCP_ENDPOINT_URL}
            </code>
            <span className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-[14.5px] font-semibold">
              <Link href={DEVELOPERS_URL} className="no-underline" style={{ color: "var(--blue-mid)" }}>
                REST API →
              </Link>
              <Link href={MCP_GUIDE_URL} className="no-underline" style={{ color: "var(--blue-mid)" }}>
                MCP guide →
              </Link>
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
