import Link from "next/link";
import { IconArrowRight, IconFileSearch, IconMessageCircle } from "@tabler/icons-react";
import { FREE_MONTHS, FREE_QUERIES, FREE_SIGNUP_URL } from "@/config/freePlan";

const example = [
  { icon: IconFileSearch, action: "Screen a lumbar MRI request" },
  { icon: IconMessageCircle, action: "Ask what documentation is missing" },
];

export default function FreePlanAnnouncement() {
  return (
    <section id="free-plan" aria-labelledby="free-plan-title" className="px-5 pb-20 sm:px-6">
      <div
        className="mx-auto grid max-w-[1100px] items-center gap-9 rounded-3xl border border-blue-500/25 p-5 sm:p-10 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:p-14"
        style={{ background: "radial-gradient(ellipse at 92% 95%, var(--blue-glow), transparent 60%), var(--featured-bg)" }}
      >
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.12em] text-accent">
            Now available · Free plan
          </p>
          <h2 id="free-plan-title" className="text-[clamp(27px,7.5vw,32px)] lg:text-[clamp(36px,4vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            {FREE_QUERIES} queries a month<br />
            <span className="text-accent">for {FREE_MONTHS} months.</span>
          </h2>
          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ink/75">
            Check a prior authorization request against payer guidelines before you submit it.
            Screenings, follow-up questions, API lookups, and MCP lookups each use one query from the same monthly allowance.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={FREE_SIGNUP_URL} className="rounded-[9px] bg-blue-600 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-blue-700">
              Create free account
            </a>
            <Link href="/pricing/" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent hover:underline">
              Compare plans <IconArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-ink/70">No credit card required. No automatic upgrade.</p>
        </div>

        <figure className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-[0_12px_36px_var(--blue-glow)] sm:p-7">
          <figcaption className="text-sm font-semibold text-ink/70">Example month</figcaption>
          <p className="mt-1 text-2xl font-bold tracking-tight">
            {FREE_QUERIES - example.length} of {FREE_QUERIES} queries left
          </p>
          <div aria-hidden="true" className="mb-6 mt-4 flex gap-1.5">
            {Array.from({ length: FREE_QUERIES }, (_, index) => (
              <span key={index} className={`h-2 flex-1 rounded-full ${index < FREE_QUERIES - example.length ? "bg-accent" : "bg-ink/10"}`} />
            ))}
          </div>
          <ul className="divide-y divide-ink/10 text-sm">
            {example.map(({ icon: Icon, action }) => (
              <li key={action} className="flex items-center gap-3 py-3">
                <Icon className="shrink-0 text-accent" size={21} aria-hidden="true" />
                <span className="flex-1">{action}</span>
                <span className="whitespace-nowrap font-semibold text-ink/70">1 query</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/70">
            Your allowance resets once, one month after signup. Unused queries don’t roll over.
          </p>
        </figure>
      </div>
    </section>
  );
}
