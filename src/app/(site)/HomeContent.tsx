"use client";

import CoverageStrip from "@/components/home-v2/CoverageStrip";
import Demo from "@/components/home-v2/Demo";
import Faq from "@/components/home-v2/Faq";
import FinalCta from "@/components/home-v2/FinalCta";
import FreePlanAnnouncement from "@/components/home-v2/FreePlanAnnouncement";
import Hero from "@/components/home-v2/Hero";
import HowItWorks from "@/components/home-v2/HowItWorks";
import Pricing from "@/components/home-v2/Pricing";
import Problem from "@/components/home-v2/Problem";
import Proof from "@/components/home-v2/Proof";
import Roles from "@/components/home-v2/Roles";

// Homepage redesign ("The Determination"). The arc: show the product's output
// first, then the free plan, the problem, how it works, proof, price, and one repeated action
// (Start free). Developer surfaces live in one Roles tile instead of two bands.
// The previous sections are still in components/home if you need to roll back.
export default function HomeContent() {
  return (
    <main className="relative z-10">
      <Hero />
      <CoverageStrip />
      <FreePlanAnnouncement />
      <Problem />
      <HowItWorks />
      {/* 1920x1080 H.264, no sound. Leave videoSrc out to show the "coming soon" poster. */}
      <Demo videoSrc="https://health.notedoctor.ai/media/notedoctor-demo.mp4" />
      <Proof />
      <Pricing />
      <Roles />
      <Faq />
      <FinalCta />
    </main>
  );
}
