import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms that apply when you use the ${SITE.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      crumbLabel="Terms of Use"
      intro={`These terms apply when you use the ${SITE.name} website. By using the site, you accept them.`}
      sections={[
        {
          heading: "About this website",
          body: [
            `This website is operated by ${SITE.name}, the parent company of Chebez Global Venture Ltd, IGA Global Investment Ltd and Body Plant Nature Resources.`,
          ],
        },
        {
          heading: "Information on this site",
          body: [
            "We take care to keep the information on this site accurate and current, but we do not guarantee it is complete or free of error.",
            "Product descriptions, specifications and availability are indicative. Nothing on this website is an offer to sell, and nothing here forms a contract. The terms of any supply, sale or service are agreed separately in writing.",
          ],
        },
        {
          heading: "Enquiries",
          body: [
            "When you send an enquiry through this site, you agree to give us accurate information, and you agree not to use the form to send unlawful, misleading or abusive content.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            `The content of this website — including text, logos, brand marks and design — belongs to ${SITE.name} or its licensors. You may not reproduce or redistribute it commercially without our written permission.`,
          ],
        },
        {
          heading: "Links to other sites",
          body: [
            "Where we link to a site we do not operate, we are not responsible for its content or its practices.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "To the extent permitted by law, we are not liable for loss arising from reliance on the content of this website. This does not limit any liability that cannot lawfully be limited.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of the Federal Republic of Nigeria.",
          ],
        },
        {
          heading: "Contact",
          body: [
            `Questions about these terms: email ${CONTACT.email} or call ${CONTACT.phones[0]}.`,
          ],
        },
      ]}
    />
  );
}
