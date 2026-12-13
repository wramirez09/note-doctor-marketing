import { pageMetadata } from "@/config/seo";
import PricingContent from "./PricingContent";

// A server file, so it can export metadata; the page itself stays a client
// component in PricingContent.
export const metadata = pageMetadata({
  title: "Pricing | NoteDoctor.AI Prior Authorization Screening",
  description:
    "NoteDoctor Pro is $25 a month plus $0.02 per AI screening call, with API and MCP access included. Enterprise plans for health systems.",
  path: "/pricing/",
});

export default function PricingPage() {
  return <PricingContent />;
}
