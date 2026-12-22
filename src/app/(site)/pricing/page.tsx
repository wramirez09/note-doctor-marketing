import { FREE_OFFER } from "@/config/freePlan";
import { pageMetadata } from "@/config/seo";
import PricingContent from "./PricingContent";

export const metadata = pageMetadata({
  title: "Pricing | NoteDoctor.AI Prior Authorization Screening",
  description:
    `Get ${FREE_OFFER} from signup. Compare NoteDoctor Free, Pro and Enterprise for prior authorization screening.`,
  path: "/pricing/",
});

export default function PricingPage() {
  return <PricingContent />;
}
