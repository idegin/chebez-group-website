import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects the information you give us.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumbLabel="Privacy Policy"
      intro={`This policy explains what ${SITE.name} does with the information you give us through this website.`}
      sections={[
        {
          heading: "What we collect",
          body: [
            "When you submit an enquiry through this website, we collect the details you choose to give us: your name, email address, phone number, company, the company in the Group you are interested in, and the content of your message.",
            "We do not collect this information any other way on this site, and we do not use advertising or tracking cookies.",
          ],
        },
        {
          heading: "Cookies and embedded content",
          body: [
            "This website sets no cookies of its own and runs no analytics or advertising trackers.",
            "The map on our Contact page is hosted by Google, and Google sets its own cookies when it loads. For that reason we do not load it automatically — it appears only after you choose to load it. If you never press the button, Google sets nothing.",
          ],
        },
        {
          heading: "Why we collect it",
          body: [
            "We use your details for one purpose: to reply to your enquiry and route it to the right company within the Group.",
            "We do not sell your information, and we do not add you to a mailing list unless you have asked us to.",
          ],
        },
        {
          heading: "Who sees it",
          body: [
            "Your enquiry is delivered by email to the relevant team within Chebez Group. Delivery is handled by ZeptoMail, our email provider, who process it on our behalf.",
            "We do not share your information with anyone else unless we are required to by law.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "We keep enquiries only as long as we need them to deal with your request and to keep a record of our correspondence with you.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Write to us and we will act on it.",
          ],
        },
        {
          heading: "Contact",
          body: [
            `If you have a question about this policy, email ${CONTACT.email} or call ${CONTACT.phones[0]}.`,
            `${SITE.name}, ${CONTACT.headOffice.full}.`,
          ],
        },
      ]}
    />
  );
}
