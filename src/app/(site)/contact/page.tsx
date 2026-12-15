import { pageMetadata } from "@/config/seo";
import { DEVELOPERS_URL } from "@/config/apiLaunch";
import { ArrowIcon, LOG_IN_URL, PrimaryCta, SIGN_UP_URL } from "@/components/home-v2/primitives";
import ContactCard from "@/components/redesign/ContactCard";
import { Callout, CtaBand, Eyebrow, Grad, h1Class, PageHero, TextLink } from "@/components/redesign/parts";

export const metadata = pageMetadata({
  title: "Contact NoteDoctor.AI | Sales, Support & Partnerships",
  description:
    "Talk to the NoteDoctor.AI team about prior authorization screening for your practice or health system, support, or partnerships.",
  path: "/contact/",
});

const SALES_EMAIL = "sales@NoteDoctor.AI";

const topics = [
  {
    t: "Sales and Enterprise",
    d: "Plans for practices and health systems, EHR integration, rate limits and volume pricing.",
    link: { label: "See pricing", href: "/pricing/" },
  },
  {
    t: "Support",
    d: "Questions about your account, your subscription or a screening result.",
    link: { label: "Log in", href: LOG_IN_URL },
  },
  {
    t: "Developers and partners",
    d: "API keys, scopes, the MCP server and integration partnerships.",
    link: { label: "Developer platform", href: DEVELOPERS_URL },
  },
];

export default function ContactPage() {
  return (
    <main className="relative z-10">
      <PageHero>
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-[72px]">
          <div className="min-w-0">
            <Eyebrow>Contact</Eyebrow>
            <h1 className={`${h1Class} max-w-[14ch] text-[clamp(40px,5.2vw,64px)]`}>
              Talk to the <Grad>NoteDoctor.AI team.</Grad>
            </h1>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Sales, support or partnerships: tell us what you&apos;re working on and we&apos;ll reply within one business
              day.
            </p>
            <div className="mt-9 border-t" style={{ borderColor: "var(--border)" }}>
              {topics.map((topic, i) => (
                <div
                  key={topic.t}
                  className={`py-5 ${i < topics.length - 1 ? "border-b" : ""}`}
                  style={{ borderColor: "var(--border)" }}
                >
                  <h2 className="m-0 text-[17px] font-bold tracking-[-0.01em]">{topic.t}</h2>
                  <p className="mt-1.5 max-w-[46ch] text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                    {topic.d}
                  </p>
                  <TextLink href={topic.link.href} className="mt-2.5">
                    {topic.link.label}
                  </TextLink>
                </div>
              ))}
            </div>
            <Callout className="mt-2">
              Leave patient names, dates of birth and member IDs out of your message.
            </Callout>
          </div>
          <div className="min-w-0">
            <ContactCard title="Send us a message" subtitle="We reply within one business day." idPrefix="contact" />
            <p className="mt-4 text-[14px]" style={{ color: "var(--muted)" }}>
              Prefer email?{" "}
              <a href={`mailto:${SALES_EMAIL}`} className="font-medium" style={{ color: "var(--blue-mid)" }}>
                {SALES_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </PageHero>

      <CtaBand
        title={
          <>
            Or skip the call and <Grad>start screening.</Grad>
          </>
        }
        body="NoteDoctor Pro is $25 a month. Cancel anytime."
      >
        <PrimaryCta href={SIGN_UP_URL} size="lg">
          Get started
          <ArrowIcon />
        </PrimaryCta>
        <TextLink href="/pricing/">See what&apos;s included</TextLink>
      </CtaBand>
    </main>
  );
}
