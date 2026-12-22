import { FREE_OFFER } from "@/config/freePlan";
import { pageMetadata } from "@/config/seo";
import PricingContent from "./PricingContent";

// A server file, so it can export metadata; the page itself stays a client
// component in PricingContent.
export const metadata = pageMetadata({
  title: "Pricing | NoteDoctor.AI Prior Authorization Screening",
  description:
    `Start free with ${FREE_OFFER}. Compare NoteDoctor Free, Pro ($25 a month plus $0.02 per AI screening call), and Enterprise.`,
  path: "/pricing/",
});

export default function PricingPage() {
  return <PricingContent />;
}
