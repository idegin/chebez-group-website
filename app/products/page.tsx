import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES, PRODUCT_IMAGES } from "@/lib/images";
import { COMPANY_PROFILES } from "@/lib/companies";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Calcium carbonate, AC gas, copper wire, residential properties, land, date syrup and date tea — every product made or supplied by a Chebez Group company.",
  alternates: { canonical: "/products" },
};

const ACCENT: Record<string, { text: string; chip: string; hover: string }> = {
  brand: {
    text: "text-brand-700",
    chip: "bg-brand-50 text-brand-800",
    hover: "hover:border-brand-300",
  },
  navy: {
    text: "text-navy-800",
    chip: "bg-navy-50 text-navy-800",
    hover: "hover:border-navy-300",
  },
  lime: {
    text: "text-lime-800",
    chip: "bg-lime-50 text-lime-900",
    hover: "hover:border-lime-400",
  },
};

export default function ProductsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: COMPANY_PROFILES.flatMap((company) =>
      company.products.map((product) => ({
        "@type": "Product",
        name: product.name,
        description: product.description,
        brand: { "@type": "Brand", name: company.name },
        url: `${SITE.url}/companies/${company.slug}#products`,
      })),
    ).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item,
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="What We Make"
        title="Products built for industry, homes and health."
        description="From the mineral that goes into a building to the syrup that goes into a child's breakfast — every product carries the Group's name."
        crumbs={[{ label: "Products" }]}
        image={IMAGES.heroProducts}
      />

      {COMPANY_PROFILES.map((company) => {
        const accent = ACCENT[company.accent];

        return (
          <section
            key={company.slug}
            aria-labelledby={`${company.slug}-products`}
            className="section border-b border-neutral-200 bg-canvas last:border-b-0 even:bg-surface"
          >
            <div className="shell">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="eyebrow text-brand-800">{company.industry}</p>
                  <h2
                    id={`${company.slug}-products`}
                    className="mt-4 text-h2 text-navy-900"
                  >
                    {company.shortName}
                  </h2>
                </div>

                <Link
                  href={`/companies/${company.slug}`}
                  className="group inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors hover:text-brand-700"
                >
                  Visit {company.shortName}
                  <PiArrowUpRightBold
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {company.products.map((product) => {
                  const image = PRODUCT_IMAGES[product.imageKey];

                  return (
                    <li key={product.name}>
                      <Link
                        href={`/companies/${company.slug}#products`}
                        className={cn(
                          "group flex h-full flex-col overflow-hidden rounded-card border border-neutral-200 bg-surface transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lg",
                          accent.hover,
                        )}
                      >
                        <span className="relative block overflow-hidden">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            placeholder="blur"
                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                            className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                          />
                        </span>

                        <span className="flex flex-1 flex-col p-7">
                          <product.icon
                            aria-hidden="true"
                            className={cn("size-7", accent.text)}
                          />

                          <h3 className="mt-4 font-ui text-h5 font-bold text-navy-900">
                            {product.name}
                          </h3>

                          <span className="mt-3 block flex-1 text-small text-ink-muted">
                            {product.description}
                          </span>

                          <span className="mt-6 flex flex-wrap gap-2">
                            {product.applications.map((application) => (
                              <span
                                key={application}
                                className={cn(
                                  "rounded-full px-3 py-1 text-caption",
                                  accent.chip,
                                )}
                              >
                                {application}
                              </span>
                            ))}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
