import Image from "next/image";
import { ScrollReveal } from "./client";
import { SectionLabel, Tick } from "./primitives";
import { proof, showPlaceholders, type Metric } from "./proof";

// Every line here is true of the product today. Add to it, don't embellish it.
const trust = [
  "Every determination cites the policy behind it",
  "Medicare and commercial payers in one workflow",
  "Export any screening as a PDF",
  "No long-term commitment",
  "Up and running in under a day",
];

function Placeholder({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-dashed px-4 py-3.5 font-mono text-[12px] leading-[1.5] ${className}`}
      style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
    >
      {children}
    </div>
  );
}

function TrustList() {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {trust.map((t) => (
        <li key={t} className="flex items-start gap-3 text-[15px] leading-[1.5]">
          <Tick />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Metrics({ metrics }: { metrics: Metric[] }) {
  if (metrics.length > 0) {
    return (
      <dl className="m-0 mt-8 grid grid-cols-2 gap-3">
        {metrics.slice(0, 2).map((m) => (
          <div key={m.label} className="rounded-xl border px-4 py-3.5" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
            <dd className="m-0 text-[24px] font-extrabold tracking-[-0.03em]" style={{ color: "var(--blue-mid)" }}>
              {m.value}
            </dd>
            <dt className="mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
              {m.label}
            </dt>
          </div>
        ))}
      </dl>
    );
  }
  return showPlaceholders ? (
    <div className="mt-8 grid grid-cols-2 gap-3">
      <Placeholder>[# screenings run — from app data]</Placeholder>
      <Placeholder>[# practices using it — confirm]</Placeholder>
    </div>
  ) : null;
}

export default function Proof() {
  const { quote, metrics } = proof;

  // Until there is a real quote, production shows the section as "why it holds
  // up" instead of an empty testimonial frame.
  if (!quote && !showPlaceholders) {
    return (
      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>Why it holds up</SectionLabel>
          <ScrollReveal className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[72px]">
            <div>
              <h2 className="m-0 text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
                An answer you can check.
              </h2>
              <p className="mt-6 max-w-[50ch] text-[17px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                Every determination shows its work: the criteria, the codes and the Medicare or payer policy it came
                from, so you can verify it before you submit.
              </p>
            </div>
            <div>
              <TrustList />
              <Metrics metrics={metrics} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel>From the clinic</SectionLabel>

        <ScrollReveal className="grid items-start gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-[72px]">
          <figure className="m-0">
            {quote ? (
              <>
                <blockquote className="m-0 text-[clamp(24px,2.6vw,36px)] font-semibold leading-[1.3] tracking-[-0.02em]">
                  “{quote.text}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {quote.photo && (
                    <Image src={quote.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                  )}
                  <div>
                    <div className="text-[15px] font-semibold">{quote.name}</div>
                    <div className="mt-0.5 text-[14px]" style={{ color: "var(--muted)" }}>
                      {quote.role}
                    </div>
                  </div>
                </figcaption>
              </>
            ) : (
              // `next dev` only: a sample to design around. Production never renders it.
              <>
                <blockquote className="m-0 text-[clamp(24px,2.6vw,36px)] font-semibold leading-[1.3] tracking-[-0.02em]">
                  “I used to learn what was missing from the denial letter. Now I find out in a minute, while the
                  patient is still in the room.”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-dashed text-[11px]"
                    style={{ borderColor: "var(--line-strong)", background: "var(--bg-card)", color: "var(--muted)" }}
                  >
                    Photo
                  </span>
                  <div>
                    <div className="text-[15px] font-semibold">Sample clinician, MD</div>
                    <div className="mt-0.5 text-[14px]" style={{ color: "var(--muted)" }}>
                      Orthopedic surgery · Example practice
                    </div>
                  </div>
                </figcaption>
                <Placeholder className="mt-5 inline-flex">
                  [PLACEHOLDER — replace with a real quote from a current user, with written permission. Set it in
                  components/home-v2/proof.ts.]
                </Placeholder>
              </>
            )}
          </figure>

          <div>
            <h3 className="text-[20px] font-bold tracking-[-0.015em]">Why the answer holds up</h3>
            <div className="mt-5">
              <TrustList />
            </div>
            <Metrics metrics={metrics} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
