import type { Metadata } from "next";

import { CompanyShowcase } from "@/components/companies/CompanyShowcase";
import { CompanyTriptych } from "@/components/companies/CompanyTriptych";
import { ArcMark } from "@/components/brand/ArcMark";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { COMPANY_PROFILES } from "@/lib/companies";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Companies",
  description:
    "Chebez Group operates three independent companies: Chebez Global Venture (manufacturing and industrial supply), IGA Global (real estate) and Body Plant (natural foods).",
  alternates: { canonical: "/companies" },
};

const COMPARISON = [
  { label: "Industry", get: (c: (typeof COMPANY_PROFILES)[number]) => c.industry },
  {
    label: "Products",
    get: (c: (typeof COMPANY_PROFILES)[number]) =>
      c.products.map((product) => product.name).join(", "),
  },
  {
    label: "Core services",
    get: (c: (typeof COMPANY_PROFILES)[number]) => c.services.slice(0, 3).join(", "),
  },
  {
    label: "Markets served",
    get: (c: (typeof COMPANY_PROFILES)[number]) =>
      c.slug === "chebez-global-venture"
        ? "Industrial, commercial, construction"
        : c.slug === "iga-global"
          ? "Individuals, families, investors"
          : "Households, retail, supermarkets",
  },
  {
    label: "Location",
    get: (c: (typeof COMPANY_PROFILES)[number]) => c.contact.addresses[0],
  },
];

export default function CompaniesPage() {
  return (
    <>
      <section
        aria-labelledby="companies-page-title"
        className="relative isolate overflow-hidden bg-navy-950 text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
        />
        <ArcMark
          strokeWidth={22}
          topClassName="stroke-white/5"
          bottomClassName="stroke-brand-500/12"
          className="animate-arc-spin pointer-events-none absolute -top-40 -right-40 -z-10 size-136"
        />

        <div className="shell relative pt-14 pb-16 lg:pt-20 lg:pb-20">
          <Breadcrumb items={[{ label: "Companies" }]} />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-400">The Group</p>
              <h1
                id="companies-page-title"
                className="mt-4 text-display text-white"
              >
                Three companies.{" "}
                <span className="font-display font-normal text-brand-400 italic">
                  One
                </span>{" "}
                standard.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-reading text-lead text-white/75">
                {SITE.name} does not run its subsidiaries by committee. Each
                company owns its market, its products and its results — and each
                answers to the same standard of quality.
              </p>
            </div>
          </div>
        </div>

        <CompanyTriptych />
      </section>

      {COMPANY_PROFILES.map((company, index) => (
        <CompanyShowcase key={company.slug} company={company} index={index} />
      ))}

      <section
        aria-labelledby="comparison-title"
        className="section border-t border-white/10 bg-navy-900"
      >
        <div className="shell">
          <p className="eyebrow text-brand-400">Side by side</p>
          <h2 id="comparison-title" className="mt-4 text-h2 text-white">
            How the three compare.
          </h2>

          <div className="mt-12 overflow-x-auto rounded-section border border-white/10">
            <table className="w-full min-w-3xl border-collapse text-left">
              <caption className="sr-only">
                Comparison of the three Chebez Group companies by industry,
                products, services, markets and location
              </caption>
              <thead>
                <tr className="bg-white/5">
                  <th
                    scope="col"
                    className="p-6 font-ui text-tiny tracking-eyebrow text-white/50 uppercase"
                  >
                    <span className="sr-only">Attribute</span>
                  </th>
                  {COMPANY_PROFILES.map((company) => (
                    <th
                      key={company.slug}
                      scope="col"
                      className="p-6 font-ui text-h6 font-bold text-white"
                    >
                      {company.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-white/10 align-top transition-colors hover:bg-white/5"
                  >
                    <th
                      scope="row"
                      className="p-6 font-ui text-caption font-semibold text-white/60"
                    >
                      {row.label}
                    </th>
                    {COMPANY_PROFILES.map((company) => (
                      <td
                        key={company.slug}
                        className="p-6 text-small text-white/80"
                      >
                        {row.get(company)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="companies-cta-title"
        className="section bg-navy-950"
      >
        <div className="shell">
          <div className="relative isolate overflow-hidden rounded-section bg-brand-500 px-8 py-16 sm:px-14 lg:px-20 lg:py-24">
            <ArcMark
              strokeWidth={24}
              topClassName="stroke-navy-950/10"
              bottomClassName="stroke-white/20"
              className="animate-arc-spin pointer-events-none absolute -top-24 -right-24 -z-10 size-96 lg:size-128"
            />

            <div className="max-w-2xl">
              <p className="eyebrow text-navy-950/70">Work with the Group</p>
              <h2
                id="companies-cta-title"
                className="mt-4 text-h1 text-navy-950"
              >
                Tell us which company you need.
              </h2>
              <p className="mt-5 max-w-reading text-lead text-navy-950/75">
                Bulk supply, a property partner, or shelf space for a product
                people trust — we will point you at the right team.
              </p>

              <Button
                href="/contact"
                variant="on-brand"
                size="lg"
                className="mt-9"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
