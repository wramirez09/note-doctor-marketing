import { FREE_OFFER, FREE_SIGNUP_URL } from "@/config/freePlan";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/components/home/faqs";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/config/seo";
import HomeContent from "./HomeContent";

// A server file, so it can export metadata; the page itself stays a client
// component in HomeContent.
export const metadata = pageMetadata({
  title: "NoteDoctor.AI | AI-Powered Prior Authorization Screening",
  description:
    `Check Medicare and commercial payer requirements before you submit a prior authorization request. Start free with ${FREE_OFFER}.`,
  path: "/",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo/nd_logo.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Prior authorization screening",
      operatingSystem: "Web",
      description:
        "AI prior authorization screening: checks a request against Medicare NCDs and LCDs and commercial payer guidelines and returns what documentation the payer will expect.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: [
        {
          "@type": "Offer",
          name: "NoteDoctor Free",
          description: `${FREE_OFFER} from signup. No credit card required.`,
          price: "0.00",
          priceCurrency: "USD",
          url: FREE_SIGNUP_URL,
        },
        {
          "@type": "Offer",
          name: "NoteDoctor Pro",
          description: "$25 a month plus $0.02 per AI screening call.",
          price: "25.00",
          priceCurrency: "USD",
          url: `${SITE_URL}/pricing/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.text },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeContent />
    </>
  );
}
