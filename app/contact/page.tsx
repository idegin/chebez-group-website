import type { Metadata } from "next";
import {
  PiClockBold,
  PiEnvelopeSimpleBold,
  PiMapPinBold,
  PiPhoneBold,
} from "react-icons/pi";

import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { COMPANY_PROFILES } from "@/lib/companies";
import { CONTACT, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Chebez Group or directly to Chebez Global Venture, IGA Global or Body Plant. Head office: Plot C-83 Murtala Mohammed Expressway, Dawaki, Abuja.",
  alternates: { canonical: "/contact" },
};

const ACCENT: Record<string, { text: string; rule: string }> = {
  brand: { text: "text-brand-700", rule: "bg-brand-500" },
  navy: { text: "text-navy-800", rule: "bg-navy-800" },
  lime: { text: "text-lime-800", rule: "bg-lime-500" },
};

const FAQS = [
  {
    question: "Which company should I contact?",
    answer:
      "If you need calcium carbonate or industrial minerals, that is Chebez Global Venture. Property, land or investment advice is IGA Global. Date syrup and date tea is Body Plant. If you are not sure, send the enquiry to the Group and we will route it.",
  },
  {
    question: "Do you handle bulk orders?",
    answer:
      "Yes. We serve both single small-scale orders and high-volume supply contracts, at the same standard.",
  },
  {
    question: "Do you deliver outside Abuja?",
    answer:
      "Yes. We deliver nationwide, scheduled around your location and your timeline.",
  },
  {
    question: "How quickly will I get a reply?",
    answer:
      "We reply to every enquiry. During business hours you can expect to hear back the same working day.",
  },
];

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE.name}`,
    url: `${SITE.url}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: SITE.legalName,
      telephone: CONTACT.phones,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${CONTACT.headOffice.street}, ${CONTACT.headOffice.area}`,
        addressLocality: CONTACT.headOffice.city,
        addressCountry: "NG",
      },
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        description="Tell us what you need and we will put you in front of the right company in the Group — usually the same working day."
        crumbs={[{ label: "Contact" }]}
        image={IMAGES.heroContact}
      />

      <section aria-labelledby="contact-form" className="section bg-canvas">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="contact-form" className="text-h2 text-navy-900">
              Send an enquiry.
            </h2>
            <p className="mt-5 max-w-reading text-body text-ink-muted">
              The more you tell us about quantities, timelines and location, the
              faster we can give you a useful answer.
            </p>

            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-section border border-neutral-200 bg-surface p-8">
              <h2 className="eyebrow text-brand-800">Head Office</h2>

              <ul className="mt-6 flex flex-col gap-5">
                <li className="flex gap-4">
                  <PiMapPinBold
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-brand-700"
                  />
                  <a
                    href={CONTACT.mapUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-small text-ink-muted transition-colors hover:text-brand-700"
                  >
                    {CONTACT.headOffice.full}
                  </a>
                </li>

                <li className="flex gap-4">
                  <PiPhoneBold
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-brand-700"
                  />
                  <span className="flex flex-col gap-1">
                    {CONTACT.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="text-small text-ink-muted transition-colors hover:text-brand-700"
                      >
                        {phone}
                      </a>
                    ))}
                  </span>
                </li>

                <li className="flex gap-4">
                  <PiEnvelopeSimpleBold
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-brand-700"
                  />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-small text-ink-muted transition-colors hover:text-brand-700"
                  >
                    {CONTACT.email}
                  </a>
                </li>

                <li className="flex gap-4">
                  <PiClockBold
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-brand-700"
                  />
                  <span className="flex flex-col gap-1">
                    {CONTACT.hours.map((entry) => (
                      <span key={entry.days} className="text-small text-ink-muted">
                        {entry.days}:{" "}
                        <span className="font-ui font-semibold text-navy-900">
                          {entry.time}
                        </span>
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-section border border-neutral-200 bg-surface p-8">
              <h2 className="eyebrow text-brand-800">Reach a company directly</h2>

              <ul className="mt-6 flex flex-col gap-5">
                {COMPANY_PROFILES.map((company) => {
                  const accent = ACCENT[company.accent];

                  return (
                    <li
                      key={company.slug}
                      className="flex gap-4 border-t border-neutral-200 pt-5 first:border-t-0 first:pt-0"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 h-10 w-1 shrink-0 rounded-full",
                          accent.rule,
                        )}
                      />
                      <div className="min-w-0">
                        <h3 className="font-ui text-small font-bold text-navy-900">
                          {company.shortName}
                        </h3>
                        <p className="text-caption text-ink-muted">
                          {company.industry}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-x-4">
                          {company.contact.phones.map((phone) => (
                            <li key={phone}>
                              <a
                                href={`tel:${phone}`}
                                className={cn(
                                  "text-caption font-semibold transition-opacity hover:opacity-70",
                                  accent.text,
                                )}
                              >
                                {phone}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="section bg-surface pt-0">
        <div className="shell">
          <h2 id="map-title" className="text-h2 text-navy-900">
            Find us.
          </h2>
          <p className="mt-5 max-w-reading text-body text-ink-muted">
            Our head office sits on the Murtala Mohammed Expressway in Dawaki,
            Abuja. Chebez Global Venture also operates from Gwagwalada.
          </p>

          <div className="mt-10 overflow-hidden rounded-section border border-neutral-200 shadow-md">
            <MapEmbed />
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-faq" className="section bg-canvas">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand-800">FAQ</p>
            <h2 id="contact-faq" className="mt-4 text-h2 text-navy-900">
              Quick answers.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={FAQS} name="contact-faq" />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
