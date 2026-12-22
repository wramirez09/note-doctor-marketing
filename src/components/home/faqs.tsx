import React from "react";
import { FREE_PLAN_FAQ } from "@/config/freePlan";

/**
 * The homepage FAQ. `a` is what the accordion shows; `text` is the same
 * answer as plain text, for the FAQPage JSON-LD. Keep the two saying the same
 * thing when you edit one.
 *
 * Not a client module, so the server page can read it for the JSON-LD.
 */
export const faqs: { q: string; a: React.ReactNode; text: string }[] = [
  // Buyer questions first (homepage redesign). Keep the price in step with /pricing.
  {
    q: "What do I need to enter?",
    a: "The clinical details: the service or CPT code, the diagnosis, the payer and plan, and what's already been tried. Leave out names, dates of birth and member IDs — the screening doesn't need them.",
    text: "The clinical details: the service or CPT code, the diagnosis, the payer and plan, and what's already been tried. Leave out names, dates of birth and member IDs — the screening doesn't need them.",
  },
  {
    q: "Which payers and policies does it check?",
    a: "Medicare coverage — National Coverage Determinations, Local Coverage Determinations and Local Coverage Articles — and commercial payers' published medical policies.",
    text: "Medicare coverage — National Coverage Determinations, Local Coverage Determinations and Local Coverage Articles — and commercial payers' published medical policies.",
  },
  { ...FREE_PLAN_FAQ, text: FREE_PLAN_FAQ.a },
  {
    q: "How much does it cost?",
    a: "Start free without a credit card. NoteDoctor Pro is $25 a month, with API and MCP access included. Health systems and high-volume groups can ask about Enterprise plans. Cancel anytime.",
    text: "Start free without a credit card. NoteDoctor Pro is $25 a month, with API and MCP access included. Health systems and high-volume groups can ask about Enterprise plans. Cancel anytime.",
  },
  {
    q: "What is prior authorization?",
    a: "Prior authorization is a review process used by health plans and insurance companies to determine whether a requested medical service, procedure, or medication is medically necessary and appropriate based on established clinical guidelines.",
    text: "Prior authorization is a review process used by health plans and insurance companies to determine whether a requested medical service, procedure, or medication is medically necessary and appropriate based on established clinical guidelines.",
  },
  {
    q: "How is medical necessity determined?",
    a: "Medical necessity is determined using evidence-based clinical guidelines and standards of care. These guidelines help ensure that treatments are safe, effective, and appropriate for a patient's condition.",
    text: "Medical necessity is determined using evidence-based clinical guidelines and standards of care. These guidelines help ensure that treatments are safe, effective, and appropriate for a patient's condition.",
  },
  {
    q: "Which medical necessity guidelines do insurance companies use?",
    a: (
      <>
        Insurance plans may use one or more of the following guideline sources:
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>Medicare guidelines</strong>, including National Coverage Determinations (NCDs), Local Coverage Determinations (LCDs), and Medicare policies.</li>
          <li><strong>Internal health plan or insurance company policies</strong></li>
          <li><strong>Third-party clinical guidelines</strong> from MCG, Evolent, Carelon, EviCore, InterQual, and NCCN.</li>
        </ul>
      </>
    ),
    text: "Insurance plans may use one or more of the following guideline sources: Medicare guidelines, including National Coverage Determinations (NCDs), Local Coverage Determinations (LCDs), and Medicare policies; internal health plan or insurance company policies; and third-party clinical guidelines from MCG, Evolent, Carelon, EviCore, InterQual, and NCCN.",
  },
  {
    q: "How do insurance plans decide which guideline to use?",
    a: (
      <>
        Insurance companies follow a guideline hierarchy that varies by plan type.
        <br /><br />
        <strong>Medicare and Medicare Advantage plans</strong> typically use: NCDs → LCDs → Medicare policies → Internal policies → Third-party guidelines → Professional society guidelines.
        <br /><br />
        <strong>Commercial insurance plans</strong> typically use: Internal policies → Third-party guidelines → Professional society guidelines.
      </>
    ),
    text: "Insurance companies follow a guideline hierarchy that varies by plan type. Medicare and Medicare Advantage plans typically use NCDs, then LCDs, then Medicare policies, then internal policies, then third-party guidelines, then professional society guidelines. Commercial insurance plans typically use internal policies, then third-party guidelines, then professional society guidelines.",
  },
  {
    q: "How does out-of-network coverage affect prior authorization?",
    a: (
      <>
        Health plans have <strong>in-network providers</strong> contracted with the insurance company. Members are encouraged to use these providers whenever possible.
        <br /><br />
        Out-of-network services are a common reason for <strong>prior authorization denials</strong>, especially for referrals — denials often occur when the requested provider is not contracted or considered out-of-network.
      </>
    ),
    text: "Health plans have in-network providers contracted with the insurance company. Members are encouraged to use these providers whenever possible. Out-of-network services are a common reason for prior authorization denials, especially for referrals — denials often occur when the requested provider is not contracted or considered out-of-network.",
  },
  {
    q: "How can providers access prior authorization guidelines?",
    a: (
      <>
        Providers—including physicians, hospitals, clinics, and advanced practice providers (NPs and PAs)—can access guidelines through individual insurance or health plan websites.
        <br /><br />
        <strong>Common challenge:</strong> Guidelines are often published as large PDF documents, making them difficult to search, interpret, and apply efficiently in clinical workflows.
      </>
    ),
    text: "Providers—including physicians, hospitals, clinics, and advanced practice providers (NPs and PAs)—can access guidelines through individual insurance or health plan websites. A common challenge: guidelines are often published as large PDF documents, making them difficult to search, interpret, and apply efficiently in clinical workflows.",
  },
];
