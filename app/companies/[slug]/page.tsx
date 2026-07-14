import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  PiCheckBold,
  PiEnvelopeSimpleBold,
  PiInstagramLogoBold,
  PiMapPinBold,
  PiPhoneBold,
} from "react-icons/pi";

import { CrossPromo } from "@/components/companies/CrossPromo";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY_WIDE_IMAGES, PRODUCT_IMAGES } from "@/lib/images";
import { COMPANY_PROFILES, getCompany } from "@/lib/companies";
import { CONTACT, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

type Params = { params: Promise<{ slug: string }> };

const ACCENT: Record<
  string,
  { text: string; soft: string; chip: string; rule: string }
> = {
  brand: {
    text: "text-brand-700",
    soft: "bg-brand-50 border-brand-200",
    chip: "bg-brand-50 text-brand-800",
    rule: "bg-brand-500",
  },
  navy: {
    text: "text-navy-800",
    soft: "bg-navy-50 border-navy-200",
    chip: "bg-navy-50 text-navy-800",
    rule: "bg-navy-800",
  },
  lime: {
    text: "text-lime-800",
    soft: "bg-lime-50 border-lime-200",
    chip: "bg-lime-50 text-lime-900",
    rule: "bg-lime-500",
  },
};

export function generateStaticParams() {
  return COMPANY_PROFILES.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) return {};

  return {
    title: company.shortName,
    description: company.about[0],
    alternates: { canonical: `/companies/${company.slug}` },
    openGraph: {
      title: `${company.name} | ${SITE.name}`,
      description: company.about[0],
    },
  };
}

export default async function CompanyPage({ params }: Params) {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) notFound();

  const accent = ACCENT[company.accent];
  const image = COMPANY_WIDE_IMAGES[company.slug];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/companies/${company.slug}#organization`,
    name: company.name,
    url: `${SITE.url}/companies/${company.slug}`,
    description: company.about[0],
    slogan: company.motto,
    telephone: company.contact.phones,
    parentOrganization: {
      "@type": "Organization",
      name: SITE.legalName,
      url: SITE.url,
    },
    address: company.contact.addresses.map((line) => ({
      "@type": "PostalAddress",
      streetAddress: line,
      addressLocality: "Abuja",
      addressCountry: "NG",
    })),
    makesOffer: company.products.map((product) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: product.name,
        description: product.description,
      },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow={company.industry}
        title={company.name}
        description={company.motto}
        crumbs={[
          { label: "Companies", href: "/companies" },
          { label: company.shortName },
        ]}
        image={image}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="#contact" size="lg">
            Make an Enquiry
          </Button>
          <Button href="#products" variant="inverse" size="lg">
            See Products
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="company-about" className="section bg-canvas">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brand-800">About</p>
            <h2
              id="company-about"
              className="mt-4 text-h2 text-navy-900"
            >
              Who {company.shortName} is.
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              {company.about.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-reading text-body text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div
              className={cn(
                "rounded-card border p-8",
                accent.soft,
              )}
            >
              <h3 className="eyebrow text-ink-muted">Mission</h3>
              <p className="mt-3 text-small text-navy-900">{company.mission}</p>
            </div>

            <div className="rounded-card border border-neutral-200 bg-surface p-8">
              <h3 className="eyebrow text-ink-muted">Vision</h3>
              <p className="mt-3 text-small text-navy-900">{company.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="values"
        aria-labelledby="company-values"
        className="section bg-surface"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Core Values</p>
          <h2 id="company-values" className="mt-4 text-h2 text-navy-900">
            {company.valuesNote ?? "What we hold to."}
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {company.values.map((value) => (
              <li
                key={value.name}
                className="group flex flex-col gap-3 rounded-card border border-neutral-200 bg-surface p-8 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-md"
              >
                {value.letter && (
                  <span
                    className={cn(
                      "font-display text-h2 leading-none transition-transform duration-300 group-hover:scale-110 group-hover:origin-left",
                      accent.text,
                    )}
                  >
                    {value.letter}
                  </span>
                )}
                <h3 className="font-ui text-h6 font-bold text-navy-900">
                  {value.name}
                </h3>
                <p className="text-small text-ink-muted">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="products"
        aria-labelledby="company-products"
        className="section bg-canvas"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Products</p>
          <h2 id="company-products" className="mt-4 text-h2 text-navy-900">
            What {company.shortName} makes.
          </h2>

          <div className="mt-12 flex flex-col gap-8">
            {company.products.map((product, index) => {
              const productImage = PRODUCT_IMAGES[product.imageKey];

              return (
                <article
                  key={product.name}
                  className="grid gap-8 overflow-hidden rounded-section border border-neutral-200 bg-surface md:grid-cols-2"
                >
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      index % 2 === 1 && "md:order-2",
                    )}
                  >
                    <Image
                      src={productImage.src}
                      alt={productImage.alt}
                      placeholder="blur"
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft hover:scale-105 md:h-full"
                    />
                  </div>

                  <div className="flex flex-col p-8 lg:p-10">
                    <product.icon
                      aria-hidden="true"
                      className={cn("size-9", accent.text)}
                    />

                    <h3 className="mt-5 font-ui text-h3 font-bold text-navy-900">
                      {product.name}
                    </h3>

                    <p className="mt-4 text-body text-ink-muted">
                      {product.description}
                    </p>

                    <h4 className="eyebrow mt-8 text-ink-muted">
                      Applications
                    </h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {product.applications.map((application) => (
                        <li
                          key={application}
                          className={cn(
                            "rounded-full px-3 py-1 text-caption",
                            accent.chip,
                          )}
                        >
                          {application}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="company-services"
        className="section bg-surface"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Services</p>
          <h2 id="company-services" className="mt-4 text-h2 text-navy-900">
            How we deliver.
          </h2>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-section border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
            {company.services.map((service) => (
              <li
                key={service}
                className="flex items-start gap-4 bg-surface p-8 transition-colors hover:bg-canvas"
              >
                <PiCheckBold
                  aria-hidden="true"
                  className={cn("mt-1 size-4 shrink-0", accent.text)}
                />
                <span className="text-small text-navy-900">{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {company.leaders.length > 0 && (
        <section
          aria-labelledby="company-leadership"
          className="section bg-canvas"
        >
          <div className="shell">
            <p className="eyebrow text-brand-800">Leadership</p>
            <h2 id="company-leadership" className="mt-4 text-h2 text-navy-900">
              The people accountable.
            </h2>

            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {company.leaders.map((leader) => (
                <li
                  key={leader.name}
                  className="flex flex-col gap-5 rounded-card border border-neutral-200 bg-surface p-8 sm:flex-row sm:gap-6"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-16 shrink-0 items-center justify-center rounded-2xl border font-display text-h4",
                      accent.soft,
                      accent.text,
                    )}
                  >
                    {leader.initials}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-ui text-h5 font-bold text-navy-900">
                      {leader.name}
                    </h3>
                    <p className={cn("mt-1 text-caption font-semibold", accent.text)}>
                      {leader.role}
                    </p>
                    <p className="mt-4 text-small text-ink-muted">{leader.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        id="faq"
        aria-labelledby="company-faq"
        className="section bg-surface"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand-800">FAQ</p>
            <h2 id="company-faq" className="mt-4 text-h2 text-navy-900">
              Questions we get asked.
            </h2>
            <p className="mt-5 text-body text-ink-muted">
              If yours is not here, ask us directly — we answer.
            </p>
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              className="mt-8"
            >
              Ask a Question
            </Button>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={company.faqs} name={`${company.slug}-faq`} />
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="company-contact"
        className="section bg-canvas"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Contact</p>
          <h2 id="company-contact" className="mt-4 text-h2 text-navy-900">
            Reach {company.shortName}.
          </h2>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-card border border-neutral-200 bg-surface p-8">
              <PiMapPinBold
                aria-hidden="true"
                className={cn("size-6", accent.text)}
              />
              <h3 className="mt-5 font-ui text-h6 font-bold text-navy-900">
                {company.contact.addresses.length > 1 ? "Offices" : "Office"}
              </h3>
              <ul className="mt-3 flex flex-col gap-3">
                {company.contact.addresses.map((line) => (
                  <li key={line} className="text-small text-ink-muted">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-neutral-200 bg-surface p-8">
              <PiPhoneBold
                aria-hidden="true"
                className={cn("size-6", accent.text)}
              />
              <h3 className="mt-5 font-ui text-h6 font-bold text-navy-900">
                Phone
              </h3>
              <ul className="mt-3 flex flex-col gap-2">
                {company.contact.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone}`}
                      className="text-small text-ink-muted transition-colors hover:text-brand-700"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-neutral-200 bg-surface p-8">
              {company.contact.instagram ? (
                <PiInstagramLogoBold
                  aria-hidden="true"
                  className={cn("size-6", accent.text)}
                />
              ) : (
                <PiEnvelopeSimpleBold
                  aria-hidden="true"
                  className={cn("size-6", accent.text)}
                />
              )}
              <h3 className="mt-5 font-ui text-h6 font-bold text-navy-900">
                {company.contact.instagram ? "Instagram" : "Email"}
              </h3>
              {company.contact.instagram ? (
                <a
                  href={company.contact.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-block text-small text-ink-muted transition-colors hover:text-brand-700"
                >
                  @bodyplantnature
                </a>
              ) : (
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-3 inline-block text-small text-ink-muted transition-colors hover:text-brand-700"
                >
                  {CONTACT.email}
                </a>
              )}

              <Button
                href="/contact"
                size="md"
                className="mt-6 w-full"
              >
                Send an Enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CrossPromo currentSlug={company.slug} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
