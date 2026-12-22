import { FREE_SIGNUP_URL } from "@/config/freePlan";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const stats = [
  { num: "50M+", label: "Medicare Advantage prior auth\nrequests per year" },
  { num: "80%", label: "Of appealed denials\noverturned" },
  { num: "13hrs", label: "Physician and staff time\non prior auth each week" },
];

export default function Hero() {
  return (
    <section className="relative text-center px-6 pt-28 pb-24 overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[900px] h-[500px]"
        style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(59,130,246,0.22) 0%, transparent 70%)" }} />

      {/* eyebrow */}
      <Reveal immediate>
        <div className="inline-block text-[12px] font-semibold tracking-[.12em] uppercase underline decoration-2 underline-offset-[6px] mb-7"
          style={{ color: "var(--blue-mid)", textDecorationColor: "rgba(59,130,246,0.45)" }}>
          AI-Powered Prior Authorization
        </div>
      </Reveal>

      <Reveal immediate delay={0.12}>
        <h1 className="text-[clamp(40px,5.5vw,72px)] font-extrabold leading-[1.08] tracking-[-0.03em] max-w-[820px] mx-auto mb-6">
          {/* Same gradient treatment and step as the blue below, in red — so the
              two halves read as one device. The whole clause carries it, so the
              ramp runs the length of the sentence rather than restarting on two
              words. Both pairs are theme tokens (styles/index.css). */}
          <span className="bg-gradient-to-br from-[var(--red-from)] to-[var(--red-to)] bg-clip-text text-transparent">
            Cut the Red Tape.
          </span>{" "}
          <span className="bg-gradient-to-br from-[var(--grad-from)] to-[var(--grad-to)] bg-clip-text text-transparent">
            Deliver Care Without Delays.
          </span>
        </h1>
      </Reveal>

      <Reveal immediate delay={0.24}>
        <p className="text-[18px] leading-[1.7] max-w-[560px] mx-auto mb-11" style={{ color: "var(--muted)" }}>
          Prior authorization wastes valuable time, burdens physicians, and puts patients at risk. NoteDoctor.AI empowers providers with clarity, speed, and compliance — so you can focus on care, not paperwork.
        </p>
      </Reveal>

      <Reveal immediate delay={0.36} className="flex items-center justify-center gap-4 flex-wrap">
        <a href={FREE_SIGNUP_URL}
          className="text-white text-[15px] font-semibold px-8 py-3.5 rounded-[9px] transition-all hover:-translate-y-0.5"
          style={{ background: "var(--blue)", boxShadow: "0 0 32px rgba(59,130,246,0.35)" }}>
          Start free
        </a>
        <Link href="#how"
          className="text-[15px] font-medium px-6 py-3.5 rounded-[9px] border transition-all hover:bg-ink/5"
          style={{ color: "var(--text)", borderColor: "var(--border)" }}>
          See how it works →
        </Link>
      </Reveal>

      {/* stat bar */}
      <Reveal immediate delay={0.5} className="flex max-w-[680px] mx-auto mt-16 rounded-2xl overflow-hidden border"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
        {stats.map((s, i) => (
          <div key={i} className="flex-1 py-6 px-5 text-center border-r last:border-r-0"
            style={{ borderColor: "var(--border)" }}>
            <div className="text-[32px] font-extrabold tracking-[-0.03em] leading-none mb-1.5"
              style={{ color: "var(--blue-mid)" }}>{s.num}</div>
            <div className="text-[12px] whitespace-pre-line leading-snug" style={{ color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </Reveal>
      <p className="text-[12px] mt-4" style={{ color: "var(--muted)" }}>
        Sources:{" "}
        <a href="https://www.kff.org/medicare/issue-brief/nearly-50-million-prior-authorization-requests-were-sent-to-medicare-advantage-insurers-in-2023/" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--muted)" }}>
          KFF, Medicare Advantage 2023
        </a>
        {" · "}
        <a href="https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "var(--muted)" }}>
          AMA Prior Authorization Physician Survey, 2025
        </a>
      </p>
    </section>
  );
}
