import { FREE_OFFER, FREE_PLAN_FAQ, PRO_SIGNUP_URL } from "@/config/freePlan";
import { ScrollReveal } from "@/components/home-v2/client";
import { ArrowIcon, GhostCta, PrimaryCta, SectionLabel, SIGN_UP_URL } from "@/components/home-v2/primitives";
import FaqAccordion from "@/components/redesign/FaqAccordion";
import { Card, CtaBand, Grad, h1Class, h2Class, MonoLabel, PageHero, TextLink, TickList } from "@/components/redesign/parts";

// Keep in step with the homepage pricing section and the JSON-LD offer in app/(site)/page.tsx.
const PRICE = 25;

const proFeatures = [
  "AI-driven prior authorization screening",
  "Denial-risk flags before submission",
  "Clinical documentation gap detection",
  "PDF export",
  "API and MCP access",
];

const enterpriseFeatures = [
  "Everything in Pro",
  "Higher rate limits and usage caps for high-volume teams",
  "EHR integration",
  "Dedicated account management",
  "SLA guarantees",
  "Volume pricing",
];

const included = [
  { t: "AI prior authorization screening", d: "Checks each request against Medicare NCDs, LCDs and LCAs and the payer's own medical policy." },
  { t: "Denial-risk flags", d: "See which criteria a request doesn't meet yet, before it goes to the payer." },
  { t: "Documentation gap detection", d: "A checklist of what the payer expects and what the note is still missing." },
  { t: "PDF export", d: "Attach the screening to the chart or the submission packet." },
  { t: "API and MCP access", d: "Screen from your EHR, internal tools, Claude or Cursor with a scoped key." },
];

const faqs = [
  FREE_PLAN_FAQ,
  {
    q: "How does Pro billing work?",
    a: `Pro costs $${PRICE} a month plus $0.02 per AI screening call. For example, 250 calls add $5 to your monthly bill, for a total of $30.`,
  },
  { q: "Can I cancel anytime?", a: "Yes. There's no long-term contract. All prices are in USD." },
  {
    q: "Is API and MCP access extra?",
    a: "Both Free and Pro include API and MCP access. On Free, lookups count toward your monthly query limit. On Pro, standard usage charges apply.",
  },
  {
    q: "What does Enterprise add?",
    a: "Higher rate limits and usage caps, EHR integration, dedicated account management, SLA guarantees and volume pricing, for high-volume practices and health systems.",
  },
  {
    q: "Do I need to send patient identifiers?",
    a: "No. Screenings need clinical details only: the service, diagnosis, payer and history. Leave out names, dates of birth and member IDs. NoteDoctor.AI is not a HIPAA business associate and does not sign BAAs.",
  },
];

export default function PricingContent() {
  return (
    <main className="relative z-10">
      <PageHero>
        <h1 className={`${h1Class} max-w-[14ch] text-[clamp(40px,5.2vw,64px)]`}>
          Start free. <Grad>Grow with Pro.</Grad>
        </h1>
        <p className="mt-7 max-w-[52ch] text-[18px] leading-[1.6] sm:text-[19px]" style={{ color: "var(--muted)" }}>
          Choose Free to try screening, Pro for ongoing use, or Enterprise for your health system.
        </p>

        <Card className="mt-12 flex flex-wrap items-center justify-between gap-6 p-7 sm:p-10">
          <div className="max-w-[62ch]">
            <MonoLabel accent>New plan</MonoLabel>
            <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.015em]">NoteDoctor Free · $0</h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
              Get {FREE_OFFER} from signup. Screenings, follow-ups, API lookups and MCP lookups share that limit.
              No credit card required.
            </p>
          </div>
          <PrimaryCta href={SIGN_UP_URL}>Start free <ArrowIcon /></PrimaryCta>
        </Card>

        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
          <div
            className="flex min-w-0 flex-col rounded-[20px] border p-8 sm:p-10"
            style={{ borderColor: "var(--blue)", background: "var(--featured-bg)", boxShadow: "0 0 0 1px var(--blue), 0 12px 48px var(--blue-glow)" }}
          >
            <MonoLabel accent>Core plan</MonoLabel>
            <h2 className="mt-3 text-[26px] font-bold leading-[1.25] tracking-[-0.015em]">NoteDoctor Pro</h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Everything you need to screen prior authorizations, catch denials before they happen, and keep patients moving.
            </p>
            <p className="m-0 mt-7 flex items-baseline gap-1.5">
              <span className="text-[72px] font-extrabold leading-none tracking-[-0.045em]">${PRICE}</span>
              <span className="text-[16px]" style={{ color: "var(--muted)" }}>
                / month
              </span>
            </p>
            <p className="mt-2 text-[15px] font-medium">+ $0.02 per AI screening call</p>
            <div className="mt-7 border-t pt-6" style={{ borderColor: "var(--border)" }}>
              <TickList className="" items={proFeatures} />
            </div>
            <div className="mt-auto pt-8">
              <PrimaryCta href={PRO_SIGNUP_URL} block>
                Choose Pro
                <ArrowIcon />
              </PrimaryCta>
              <p className="mt-3.5 text-center text-[13px]" style={{ color: "var(--muted)" }}>
                All prices in USD. Cancel anytime.
              </p>
            </div>
          </div>

          <Card className="flex flex-col p-8 sm:p-10">
            <MonoLabel>For health systems</MonoLabel>
            <h2 className="mt-3 text-[26px] font-bold leading-[1.25] tracking-[-0.015em]">Enterprise</h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              High-volume practices and health systems with custom integration and dedicated support needs.
            </p>
            <p className="m-0 mt-7 text-[56px] font-extrabold leading-[1.05] tracking-[-0.04em]">Custom</p>
            <div className="mt-7 border-t pt-6" style={{ borderColor: "var(--border)" }}>
              <TickList className="" items={enterpriseFeatures} />
            </div>
            <div className="mt-auto pt-8">
              <GhostCta href="/contact/" className="flex w-full">
                Contact sales
              </GhostCta>
              <p className="mt-3.5 text-center text-[13px]" style={{ color: "var(--muted)" }}>
                We reply within one business day.
              </p>
            </div>
          </Card>
        </div>
      </PageHero>

      <section className="px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>In every plan</SectionLabel>
          <h2 className={`${h2Class} max-w-[22ch]`}>Everything it takes to get a request right the first time.</h2>
          <ScrollReveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((f) => (
              <Card key={f.t} className="p-[26px]">
                <h3 className="m-0 text-[18px] font-bold leading-[1.3] tracking-[-0.015em]">{f.t}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                  {f.d}
                </p>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>Questions</SectionLabel>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <div>
              <h2 className="m-0 text-[clamp(32px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
                Pricing questions
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                What&apos;s included, how billing works, and when Enterprise makes sense.
              </p>
              <p className="mt-5">
                <TextLink href="/contact/">Anything else? Talk to us</TextLink>
              </p>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Screen your next prior auth <Grad>before it goes out.</Grad>
          </>
        }
        body={`Get ${FREE_OFFER} from signup. No credit card required.`}
      >
        <PrimaryCta href={SIGN_UP_URL} size="lg">
          Start free
          <ArrowIcon />
        </PrimaryCta>
        <TextLink href="/contact/">Need volume pricing? Contact sales</TextLink>
      </CtaBand>
    </main>
  );
}
