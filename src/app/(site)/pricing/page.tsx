import { pageMetadata } from "@/config/seo";
import PricingContent from "./PricingContent";

export const metadata = pageMetadata({
  title: "Pricing | NoteDoctor.AI Prior Authorization Screening",
  description:
    "NoteDoctor Pro is $25 a month, with API and MCP access included. Enterprise plans for health systems.",
  path: "/pricing/",
});

export default function PricingPage() {
  return <PricingContent />;
}
