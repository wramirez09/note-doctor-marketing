import { FREE_OFFER } from "@/config/freePlan";
import { Magnetic, ScrollReveal } from "./client";
import { ArrowIcon, PrimaryCta, SIGN_UP_URL } from "./primitives";
import ContactCard from "@/components/redesign/ContactCard";

export default function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[200px] left-1/2 h-[640px] w-[1100px] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse at 50% 50%, var(--blue-glow) 0%, transparent 70%)" }}
      />
      <ScrollReveal className="relative mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[72px]">
        <div>
          <h2 className="m-0 text-[clamp(36px,4.4vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
            Screen your next prior auth{" "}
            <span className="bg-gradient-to-br from-[var(--grad-from)] to-[var(--grad-to)] bg-clip-text text-transparent">
              before it goes out.
            </span>
          </h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
            Get {FREE_OFFER} from signup. No credit card required.
          </p>
          <div className="mt-9">
            <Magnetic>
              <PrimaryCta href={SIGN_UP_URL} size="lg">
                Start free
                <ArrowIcon />
              </PrimaryCta>
            </Magnetic>
          </div>
        </div>

        <ContactCard
          title="Rather talk to someone first?"
          subtitle="For health systems, groups and anyone who wants a walkthrough. We reply within one business day."
          idPrefix="cta"
        />
      </ScrollReveal>
    </section>
  );
}
