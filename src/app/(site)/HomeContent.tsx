"use client";

import CoverageStrip from "@/components/home-v2/CoverageStrip";
import Demo from "@/components/home-v2/Demo";
import Faq from "@/components/home-v2/Faq";
import FinalCta from "@/components/home-v2/FinalCta";
import Hero from "@/components/home-v2/Hero";
import HowItWorks from "@/components/home-v2/HowItWorks";
import Pricing from "@/components/home-v2/Pricing";
import Problem from "@/components/home-v2/Problem";
import Proof from "@/components/home-v2/Proof";
import Roles from "@/components/home-v2/Roles";

// Homepage redesign ("The Determination"). The arc: show the product's output
// first, then the problem, how it works, proof, price, and one repeated action
// (Get started). Developer surfaces live in one Roles tile instead of two bands.
// The previous sections are still in components/home if you need to roll back.
export default function HomeContent() {
  return (
    <main className="relative z-10">
      <Hero />
      <CoverageStrip />
      <Problem />
      <HowItWorks />
      {/* Placeholder until the new demo video is ready. The previous video was
          cloudName="diyenxuol" publicId="Introvideo_tvoo2t"; it didn't fit the 16:9 frame. */}
      <Demo />
      <Proof />
      <Pricing />
      <Roles />
      <Faq />
      <FinalCta />
    </main>
  );
}
