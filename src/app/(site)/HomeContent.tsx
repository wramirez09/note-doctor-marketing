"use client";

import ApiAnnouncement from "@/components/home/ApiAnnouncement";
import McpAnnouncement from "@/components/home/McpAnnouncement";
import Hero from "@/components/home/Hero";
import Problem from "@/components/home/Problem";
import DemoVideo from "@/components/home/DemoVideo";
import HowItHelps from "@/components/home/HowItHelps";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";

export default function HomeContent() {
  return (
    <main className="relative z-10">
      {/* Clinical buyers first (problem, how it helps, proof), then developers.
          The top banner already announces MCP, so the developer sections can
          sit lower. Hero's "See how it works" links to #how, right after Problem. */}
      <Hero />
      <Problem />
      <HowItHelps />
      <DemoVideo cloudName="diyenxuol" publicId="Introvideo_tvoo2t" />
      {/* Swap for <ApiCallout /> (components/home/ApiCallout) for the compact card treatment. */}
      <ApiAnnouncement />
      <McpAnnouncement />
      <FAQ />
      <Contact />
    </main>
  );
}
