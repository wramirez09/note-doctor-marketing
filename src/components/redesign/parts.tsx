import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Tick } from "@/components/home-v2/primitives";

/*
 * Building blocks for the redesigned subpages (For You, Pricing, Developers,
 * MCP guide). They share the homepage redesign's tokens and type scale.
 */

export const h1Class =
  "m-0 mt-6 font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]";
export const h2Class =
  "m-0 text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]";
export const h2SmallClass =
  "m-0 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]";

export function Grad({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-br from-[var(--grad-from)] to-[var(--grad-to)] bg-clip-text text-transparent">{children}</span>
  );
}

export function Eyebrow({ children, pill }: { children: ReactNode; pill?: string }) {
  return (
    <p className="m-0 flex flex-wrap items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--blue)", boxShadow: "0 0 6px var(--blue)" }} />
      {children}
      {pill && (
        <span
          className="rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.08em]"
          style={{ borderColor: "var(--blue-border)", background: "var(--blue-dim)" }}
        >
          {pill}
        </span>
      )}
    </p>
  );
}

/** Top of a subpage: soft glow, then the content. */
export function PageHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-20 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-56 -top-40 h-[640px] w-[900px]"
        style={{ background: "radial-gradient(ellipse at 50% 45%, var(--blue-glow) 0%, transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[1100px]">{children}</div>
    </section>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[17px] leading-[1.65] ${className}`} style={{ color: "var(--muted)" }}>
      {children}
    </p>
  );
}

export function MonoLabel({ children, accent = false, className = "" }: { children: ReactNode; accent?: boolean; className?: string }) {
  return (
    <p className={`m-0 font-mono text-[11px] uppercase tracking-[0.12em] ${className}`} style={{ color: accent ? "var(--blue-mid)" : "var(--muted)" }}>
      {children}
    </p>
  );
}

export function TickList({ items, className = "mt-7", size = "text-[15px]" }: { items: ReactNode[]; className?: string; size?: string }) {
  return (
    <ul className={`m-0 flex list-none flex-col gap-3 p-0 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className={`flex items-start gap-3 leading-[1.55] ${size}`}>
          <Tick tone="blue" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StatCell({ value, children, big = false }: { value: string; children: ReactNode; big?: boolean }) {
  return (
    <div className="min-w-0 flex-[1_1_200px] border-t pt-5" style={{ borderColor: "var(--line-strong)" }}>
      <p
        className={`m-0 font-extrabold leading-none tracking-[-0.04em] ${big ? "text-[clamp(40px,4.4vw,56px)]" : "text-[40px]"}`}
        style={{ color: "var(--blue-mid)" }}
      >
        {value}
      </p>
      <p className="mt-3 max-w-[26ch] text-[15px] leading-[1.5]">{children}</p>
    </div>
  );
}

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2" style={{ color: "var(--muted)" }}>
      {children}
    </a>
  );
}

export function SourceLine({ children, className = "mt-5" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[12.5px] leading-[1.6] ${className}`} style={{ color: "var(--muted)" }}>
      {children}
    </p>
  );
}

export function Card({ children, className = "", hover = true, style }: { children: ReactNode; className?: string; hover?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      className={`min-w-0 rounded-2xl border ${hover ? "transition-[border-color,transform] duration-300 hover:border-[var(--blue-border)] motion-safe:hover:-translate-y-0.5" : ""} ${className}`}
      style={{ borderColor: "var(--border)", background: "var(--bg-card)", ...style }}
    >
      {children}
    </div>
  );
}

/** Text link with an arrow that nudges on hover. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `group inline-flex items-center gap-1.5 text-[15px] font-semibold no-underline ${className}`;
  const inner = (
    <>
      {children}
      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]">
        →
      </span>
    </>
  );
  return href.startsWith("http") ? (
    <a href={href} className={cls} style={{ color: "var(--blue-mid)" }}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} style={{ color: "var(--blue-mid)" }}>
      {inner}
    </Link>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center whitespace-nowrap rounded-md border px-2 py-[3px] font-mono text-[11.5px] leading-[1.4]"
      style={{ borderColor: "var(--blue-border)", background: "var(--blue-dim)", color: "var(--blue-mid)" }}
    >
      {children}
    </span>
  );
}

export function ScopeChips({ scopes }: { scopes: string[] }) {
  if (scopes.length === 0) {
    return (
      <span className="inline-flex rounded-md border px-2 py-[3px] font-mono text-[11.5px] leading-[1.4]" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
        no scope
      </span>
    );
  }
  return (
    <>
      {scopes.map((s) => (
        <Chip key={s}>{s}</Chip>
      ))}
    </>
  );
}

function WarnIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-[18px] w-[18px] shrink-0" style={{ color: "var(--warn)" }}>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    </svg>
  );
}

/** Something to watch out for, like what not to send. */
export function Callout({ children, className = "mt-7" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border px-[18px] py-4 text-[14.5px] leading-[1.6] ${className}`} style={{ borderColor: "var(--warn-border)", background: "var(--warn-dim)" }}>
      <WarnIcon />
      <span>{children}</span>
    </div>
  );
}

/** A useful aside, like the tool timeout tip. */
export function InfoNote({ children, className = "mt-7" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border px-[18px] py-4 text-[14.5px] leading-[1.6] ${className}`} style={{ borderColor: "var(--blue-border)", background: "var(--blue-dim)" }}>
      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--blue)" }} />
      <span>{children}</span>
    </div>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[5px] px-1.5 py-px font-mono text-[0.88em]" style={{ background: "var(--surface-strong)", color: "var(--text)" }}>
      {children}
    </code>
  );
}

function WindowDots() {
  return (
    <>
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
    </>
  );
}

/*
 * Code samples stay dark in both themes. Lines are plain strings: a line that
 * starts with # or // is a comment, and {b:text} marks text in the accent color.
 */
/** One code line. `{b:text}` marks an accent span; lines starting with # or // are comments (muted, accents kept). */
function CodeLine({ src }: { src: string }) {
  const t = src.trim();
  const comment = t.startsWith("#") || t.startsWith("//");
  const parts: ReactNode[] = [];
  const re = /\{b:(.*?)\}/g;
  let pos = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    parts.push(src.slice(pos, m.index));
    parts.push(
      <span key={m.index} style={{ color: "#60a5fa" }}>
        {m[1]}
      </span>,
    );
    pos = m.index + m[0].length;
  }
  parts.push(src.slice(pos));
  return comment ? <span style={{ color: "rgba(240,244,255,0.45)" }}>{parts}</span> : <>{parts}</>;
}

export function CodePanel({ lines, tabs, title, className = "" }: { lines: string[]; tabs?: string[]; title?: string; className?: string }) {
  return (
    <div className={`midnight min-w-0 overflow-hidden rounded-[14px] border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)] ${className}`} style={{ background: "#0b0f19", borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="flex items-center gap-1.5 border-b px-3.5 py-2.5" style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" }}>
        <WindowDots />
        <span className="ml-2.5 flex gap-1">
          {tabs
            ? tabs.map((t, i) => (
                <span
                  key={t}
                  className="rounded-md px-2.5 py-1 font-mono text-[11.5px]"
                  style={i === 0 ? { background: "rgba(255,255,255,0.08)", color: "#f0f4ff" } : { color: "rgba(240,244,255,0.45)" }}
                >
                  {t}
                </span>
              ))
            : title && (
                <span className="ml-1.5 font-mono text-[11.5px]" style={{ color: "rgba(240,244,255,0.45)" }}>
                  {title}
                </span>
              )}
        </span>
      </div>
      <pre className="m-0 overflow-x-auto px-5 py-[18px] font-mono text-[12.5px] leading-[1.75] tracking-[-0.01em]" style={{ color: "#f0f4ff" }}>
        <code>
          {lines.map((l, i) => (
            <span key={i} className="block min-h-[1.75em]">
              <CodeLine src={l} />
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

/** A framed screenshot from the app, one capture per theme. */
export function Shot({
  light,
  dark,
  width,
  height,
  alt,
  title,
  caption,
  fade = false,
}: {
  light: string;
  dark: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
  fade?: boolean;
}) {
  // Long rows are cropped on the right; the fade makes the cut read as intentional.
  const mask = fade ? "[mask-image:linear-gradient(to_right,#000_72%,transparent_100%)]" : "";
  return (
    <figure className="m-0 min-w-0">
      <div className="nd-zoom overflow-hidden rounded-[14px] border" style={{ background: "var(--bg-card)", borderColor: "var(--line-strong)", boxShadow: "var(--shadow-lift)" }}>
        <div className="flex items-center gap-1.5 border-b px-3.5 py-[11px]" style={{ borderColor: "var(--border)" }}>
          <WindowDots />
          <span className="ml-2 text-[12px]" style={{ color: "var(--muted)" }}>
            {title}
          </span>
        </div>
        <Image src={light} alt={alt} width={width} height={height} loading="lazy" className={`block h-auto w-full dark:hidden ${mask}`} />
        <Image src={dark} alt={alt} width={width} height={height} loading="lazy" className={`hidden h-auto w-full dark:block ${mask}`} />
      </div>
      <figcaption className="mt-3.5 font-mono text-[11.5px] tracking-[0.04em]" style={{ color: "var(--muted)" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

/** Closing call to action for a subpage. */
export function CtaBand({ title, body, children }: { title: ReactNode; body: ReactNode; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[200px] left-1/2 h-[640px] w-[1100px] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse at 50% 50%, var(--blue-glow) 0%, transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[1100px]">
        <h2 className="m-0 max-w-[18ch] text-[clamp(36px,4.4vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>
        <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
          {body}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">{children}</div>
      </div>
    </section>
  );
}
