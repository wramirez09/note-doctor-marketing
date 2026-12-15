import Link from "next/link";
import type { ReactNode } from "react";

export const SIGN_UP_URL = "https://app.notedoctor.ai/auth/sign-up";
export const LOG_IN_URL = "https://app.notedoctor.ai/auth/login";

/** Section readout: "01 / The problem" with a hairline running to the edge. */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p
      className="mb-10 flex items-center gap-3.5 font-mono text-[12px] uppercase tracking-[0.12em]"
      style={{ color: "var(--blue-mid)" }}
    >
      <span>{index}</span>
      <span aria-hidden="true" style={{ color: "var(--muted)" }}>
        /
      </span>
      <span>{children}</span>
      <span aria-hidden="true" className="h-px flex-1" style={{ background: "var(--border)" }} />
    </p>
  );
}

export function ArrowIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PlayIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={className}>
      <path d="M7 4.5v15l12.5-7.5z" />
    </svg>
  );
}

type CtaProps = {
  href: string;
  children: ReactNode;
  size?: "md" | "lg";
  block?: boolean;
  className?: string;
};

function CtaLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return href.startsWith("http") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const ctaBase =
  "items-center justify-center gap-2.5 rounded-[9px] font-semibold no-underline transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out motion-safe:hover:-translate-y-0.5";

/** The one primary action. White on --cta measures 5.2:1 in both themes. */
export function PrimaryCta({ href, children, size = "md", block = false, className = "" }: CtaProps) {
  const sizing = size === "lg" ? "min-h-[56px] px-[30px] text-[17px]" : "min-h-[52px] px-[26px] text-[16px]";
  return (
    <CtaLink
      href={href}
      className={`${ctaBase} ${sizing} ${block ? "flex w-full" : "inline-flex"} bg-[var(--cta)] text-white shadow-[0_0_32px_rgba(59,130,246,0.35)] hover:bg-[var(--cta-hover)] hover:shadow-[0_0_44px_rgba(59,130,246,0.5)] ${className}`}
    >
      {children}
    </CtaLink>
  );
}

export function GhostCta({ href, children, className = "" }: CtaProps) {
  return (
    <CtaLink
      href={href}
      className={`${ctaBase} inline-flex min-h-[52px] border border-[var(--line-strong)] bg-[var(--surface)] px-[22px] text-[16px] font-medium text-[var(--text)] hover:bg-[var(--surface-strong)] ${className}`}
    >
      {children}
    </CtaLink>
  );
}

/** Status tick, drawn as text per the design system: green ✓ or blue ✓. */
export function Tick({ tone = "ok", size = 18 }: { tone?: "ok" | "blue"; size?: number }) {
  const colors =
    tone === "ok"
      ? { color: "var(--ok)", background: "var(--ok-dim)", borderColor: "var(--ok-border)" }
      : { color: "var(--blue-mid)", background: "var(--blue-dim)", borderColor: "var(--blue-border)" };
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 grid shrink-0 place-items-center rounded-full border text-[10px] font-bold"
      style={{ ...colors, width: size, height: size }}
    >
      ✓
    </span>
  );
}
