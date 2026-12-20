import Image from "next/image";
import Link from "next/link";
import { DEVELOPERS_URL, DOCS_URL, MCP_GUIDE_URL } from "@/config/apiLaunch";

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Pricing", href: "/pricing/" },
      { label: "For You", href: "/for-you/" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "REST API", href: DEVELOPERS_URL },
      { label: "MCP guide", href: MCP_GUIDE_URL },
      { label: "API docs", href: DOCS_URL },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "/contact/" },
      { label: "Privacy", href: "https://app.notedoctor.ai/legal/privacy-policy" },
      { label: "Terms", href: "https://app.notedoctor.ai/legal/terms-of-service" },
      { label: "Log in", href: "https://app.notedoctor.ai/auth/login" },
    ],
  },
];

function FooterAnchor({ href, label }: FooterLink) {
  const className = "nd-link-draw w-fit text-[14px] no-underline transition-colors hover:text-[var(--text)]";
  const style = { color: "var(--muted)" };
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {label}
    </a>
  ) : (
    <Link href={href} className={className} style={style}>
      {label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10" style={{ background: "var(--header-bg)" }}>
      <div className="mx-auto max-w-[1100px] px-6 pb-10 pt-16">
        <div className="grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline" style={{ color: "var(--text)" }}>
              <Image src="/images/logo/nd_logo.svg" alt="" width={28} height={28} />
              <span className="text-[15px] font-bold tracking-[-0.02em]">NoteDoctor.AI</span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              AI prior authorization screening for physicians, practices and health systems.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                {col.title}
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <FooterAnchor key={l.label} {...l} />
                ))}
              </div>
            </nav>
          ))}
        </div>
        {/* muted, not faint: the old faint footer text measured 2.1:1. */}
        <p className="mt-12 border-t pt-6 text-[13px]" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          © 2026 NoteDoctor.AI — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
