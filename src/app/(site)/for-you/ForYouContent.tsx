import { ScrollReveal } from "@/components/home-v2/client";
import { ArrowIcon, GhostCta, PrimaryCta, SectionLabel, SIGN_UP_URL } from "@/components/home-v2/primitives";
import ContactCard from "@/components/redesign/ContactCard";
import {
  Card,
  Eyebrow,
  Grad,
  h1Class,
  h2Class,
  h2SmallClass,
  Lead,
  MonoLabel,
  PageHero,
  Shot,
  SourceLine,
  SourceLink,
  StatCell,
  TickList,
} from "@/components/redesign/parts";

const AMA_SURVEY = "https://www.ama-assn.org/system/files/prior-authorization-survey.pdf";
const AMA_FIX =
  "https://www.ama-assn.org/practice-management/prior-authorization/fixing-prior-auth-nearly-40-prior-authorizations-week-way";
const AMA_INFO =
  "https://www.ama-assn.org/practice-management/prior-authorization/harnessing-informatics-power-cut-physician-burdens";
const ASH = "https://ashpublications.org/ashclinicalnews/news/7981/Standing-Up-to-Prior-Authorization";

// Each role card jumps to its section further down the page.
const doors = [
  { href: "#physicians", label: "Physicians", title: "Know what the payer needs while the patient is still in the room." },
  { href: "#practice", label: "Practice administrators & billing", title: "One checklist per request. Fewer resubmissions." },
  { href: "#systems", label: "Health systems", title: "Standardize screening across departments." },
];

const pains = [
  { t: "Delays add up at scale", d: "93% of physicians say prior auth delays care. Across a system, that's thousands of delayed treatments a year." },
  { t: "Manual work compounds", d: "Manual processes waste time and multiply across departments, locations and payer contracts." },
  { t: "Delays cost more later", d: "Delayed care leads to more ER visits, hospitalizations and readmissions, all of which cost more than an approval." },
  { t: "Trust erodes", d: "Patients blame their care team for delays and denials that start with the insurer." },
];

const gains = [
  { t: "Streamlined workflows", d: "Centralize and standardize prior auth across departments, so valid requests move faster and appeals drop." },
  { t: "Fewer avoidable delays", d: "Clear requirements up front cut resubmissions and stop denials before they happen." },
  { t: "Payer requirements, met the first time", d: "Every team screens against the same Medicare and commercial policies, at the scale your system runs." },
  { t: "Protected clinicians", d: "Less administrative load for physicians and staff, and better retention." },
];

export default function ForYouContent() {
  return (
    <main className="relative z-10">
      <PageHero>
        <Eyebrow>For your role</Eyebrow>
        <h1 className={`${h1Class} max-w-[15ch] text-[clamp(40px,5.2vw,64px)]`}>
          Prior auth, from <Grad>your side of the desk.</Grad>
        </h1>
        <p className="mt-7 max-w-[56ch] text-[18px] leading-[1.6] sm:text-[19px]" style={{ color: "var(--muted)" }}>
          Physicians, practice teams and health systems each lose time to prior authorization in a different way.
          Here&apos;s what NoteDoctor.AI changes for each of you.
        </p>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {doors.map((d) => (
            <a
              key={d.href}
              href={d.href}
              className="group flex min-w-0 flex-col justify-between gap-7 rounded-2xl border p-6 no-underline transition-[border-color,transform] duration-300 hover:border-[var(--blue-border)] motion-safe:hover:-translate-y-0.5"
              style={{ borderColor: "var(--border)", background: "var(--bg-card)", color: "var(--text)" }}
            >
              <span className="block">
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
                  {d.label}
                </span>
                <span className="mt-3 block text-[19px] font-bold leading-[1.3] tracking-[-0.015em]">{d.title}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: "var(--blue-mid)" }}>
                See what changes
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-y-[2px]">
                  ↓
                </span>
              </span>
            </a>
          ))}
        </div>
      </PageHero>

      <section className="px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>Why it matters</SectionLabel>
          <h2 className={`${h2Class} max-w-[22ch]`}>Prior authorization delays care, and physicians see it every week.</h2>
          <ScrollReveal className="mt-14 flex flex-wrap gap-8">
            <StatCell value="93%" big>of physicians say prior auth delays the care their patients need.</StatCell>
            <StatCell value="82%" big>say it leads patients to abandon treatment.</StatCell>
            <StatCell value="29%" big>have seen it cause a serious adverse event.</StatCell>
            <StatCell value="89%" big>say it adds to physician burnout.</StatCell>
          </ScrollReveal>
          <SourceLine className="mt-6">
            Sources: American Medical Association — <SourceLink href={AMA_SURVEY}>prior authorization physician survey</SourceLink> ·{" "}
            <SourceLink href={AMA_FIX}>Fixing prior auth</SourceLink> · <SourceLink href={AMA_INFO}>Harnessing informatics</SourceLink>.
          </SourceLine>
          <div className="mt-16 flex flex-wrap items-center gap-x-14 gap-y-6 rounded-[18px] border p-9" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
            <p className="m-0 text-[clamp(44px,5vw,64px)] font-extrabold leading-none tracking-[-0.04em]">300,000+</p>
            <div className="min-w-0 flex-[1_1_420px]">
              <p className="m-0 text-[18px] leading-[1.55]">
                claims denied in two months by an automated system, without patient files ever being reviewed, according
                to a 2023 investigation. That isn&apos;t efficiency. It&apos;s harm disguised as savings.
              </p>
              <SourceLine className="mt-3">
                Source: <SourceLink href={ASH}>ASH Clinical News, “Standing Up to Prior Authorization”</SourceLink>.
              </SourceLine>
            </div>
          </div>
        </div>
      </section>

      <section id="physicians" className="scroll-mt-28 px-6 py-24">
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px]">
          <div className="min-w-0">
            <SectionLabel>Physicians</SectionLabel>
            <h2 className={`${h2SmallClass} max-w-[20ch]`}>Know what the payer needs while the patient is still in the room.</h2>
            <Lead className="mt-5 max-w-[54ch]">
              Screen the order at the point of care and document the right things the first time, instead of
              reconstructing them for an appeal.
            </Lead>
            <div className="mt-9 flex flex-wrap gap-6">
              <StatCell value="39">prior authorizations a physician completes in an average week.</StatCell>
              <StatCell value="13 hrs">of physician and staff time they take, every week.</StatCell>
            </div>
            <SourceLine className="mt-4">
              Source: <SourceLink href={AMA_SURVEY}>AMA prior authorization physician survey</SourceLink>.
            </SourceLine>
            <MonoLabel className="mt-9">What changes</MonoLabel>
            <TickList
              className="mt-4"
              items={[
                <><b>Clarity up front.</b> See the documentation a procedure and payer require before you order.</>,
                <><b>Fewer appeals.</b> Catch the missing note before submission, not after a denial.</>,
                <><b>Faster to treatment.</b> A complete request doesn&apos;t wait on a second round.</>,
                <><b>Less administrative load.</b> The checklist says exactly what to add, so nothing gets rebuilt later.</>,
              ]}
            />
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PrimaryCta href={SIGN_UP_URL}>
                Get started
                <ArrowIcon />
              </PrimaryCta>
              <span className="text-[13.5px]" style={{ color: "var(--muted)" }}>
                $25 a month. Cancel anytime.
              </span>
            </div>
          </div>
          <Shot
            light="/images/product/report-overview-light.webp"
            dark="/images/product/report-overview-dark.webp"
            width={720}
            height={386}
            alt="NoteDoctor.AI report overview for a lumbar spine MRI request: potentially supported by objective neurologic deficit, CPT 72148, ICD-10 M54.16"
            title="NoteDoctor.AI — Report"
            caption="From the app — the overview of a lumbar spine MRI screening."
          />
        </div>
      </section>

      <section id="practice" className="scroll-mt-28 px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-[72px]">
          <div className="min-w-0 lg:order-last">
            <SectionLabel>Practice administrators &amp; billing</SectionLabel>
            <h2 className={`${h2SmallClass} max-w-[18ch]`}>One checklist per request. Fewer resubmissions.</h2>
            <Lead className="mt-5 max-w-[54ch]">
              Every screening ends in a documentation checklist, so the packet goes out complete the first time.
            </Lead>
            <div className="mt-9 flex flex-wrap gap-6">
              <StatCell value="40%">of physicians have staff who work only on prior authorization.</StatCell>
            </div>
            <SourceLine className="mt-4">
              Source: <SourceLink href={AMA_SURVEY}>AMA prior authorization physician survey</SourceLink>.
            </SourceLine>
            <MonoLabel className="mt-9">What changes</MonoLabel>
            <TickList
              className="mt-4"
              items={[
                <><b>A checklist for every request:</b> what the payer expects, and what the note is still missing.</>,
                <><b>Denial-risk flags before submission,</b> while the chart is still open.</>,
                <><b>PDF export</b> to attach the screening to the packet or the chart.</>,
                <><b>One standard across the team:</b> every request checked against the same policies.</>,
              ]}
            />
            <div className="mt-9">
              <PrimaryCta href={SIGN_UP_URL}>
                Get started
                <ArrowIcon />
              </PrimaryCta>
            </div>
          </div>
          <Shot
            light="/images/product/report-gaps-light.webp"
            dark="/images/product/report-gaps-dark.webp"
            width={1240}
            height={510}
            alt="NoteDoctor.AI report summary listing what to add before a lumbar spine MRI request is submitted"
            title="NoteDoctor.AI — Report summary"
            caption="From the app — what to add before a lumbar spine MRI request goes out."
            fade
          />
        </div>
      </section>

      <section id="systems" className="scroll-mt-28 px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>Health systems</SectionLabel>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-[72px]">
            <div>
              <h2 className={`${h2SmallClass} max-w-[16ch]`}>Standardize screening across departments.</h2>
              <Lead className="mt-5">
                Prior authorization overhead compounds across departments, locations and payer contracts. NoteDoctor.AI
                gives every team the same screen, against the same policies.
              </Lead>
            </div>
            <ScrollReveal className="grid gap-4 sm:grid-cols-2">
              {pains.map((p) => (
                <Card key={p.t} hover={false} className="p-6">
                  <h3 className="m-0 text-[17px] font-bold leading-[1.3] tracking-[-0.015em]">{p.t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                    {p.d}
                  </p>
                </Card>
              ))}
            </ScrollReveal>
          </div>

          <div
            className="mt-[72px] grid gap-10 rounded-[20px] border p-8 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-[72px]"
            style={{ borderColor: "var(--blue)", background: "var(--featured-bg)", boxShadow: "0 0 0 1px var(--blue), 0 12px 48px var(--blue-glow)" }}
          >
            <div>
              <MonoLabel accent>Enterprise</MonoLabel>
              <h3 className="mt-3.5 text-[28px] font-bold leading-[1.25] tracking-[-0.015em]">Ready to screen at system scale?</h3>
              <p className="mt-3.5 text-[16px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                Enterprise plans include EHR integration, dedicated account management, SLA guarantees and volume pricing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PrimaryCta href="#contact">
                  Contact sales
                  <ArrowIcon />
                </PrimaryCta>
                <GhostCta href="/pricing/">View pricing</GhostCta>
              </div>
            </div>
            <div>
              <MonoLabel>What changes</MonoLabel>
              <TickList className="mt-4" items={gains.map((g) => <><b>{g.t}.</b> {g.d}</>)} />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 px-6 py-28" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[72px]">
          <div>
            <h2 className="m-0 text-[clamp(36px,4.4vw,56px)] font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
              Start a conversation.
            </h2>
            <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Tell us about your role and what you&apos;re trying to solve, and we&apos;ll show you where NoteDoctor.AI fits.
            </p>
            <TickList size="text-[16px]" className="mt-8" items={["No long-term commitment", "Up and running in under a day", "Dedicated onboarding support"]} />
          </div>
          <ContactCard title="Tell us what you're solving" subtitle="We reply within one business day." idPrefix="foryou" />
        </div>
      </section>
    </main>
  );
}
