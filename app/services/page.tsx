import type { Metadata } from "next";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { Certifications } from "@/components/sections/Certifications";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Manufacturing, industrial supply, property development, investment advisory, food manufacturing and distribution — each delivered by the Chebez Group company that specialises in it.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Six services, each with an owner."
        description="Every service below is delivered by the company that specialises in it — never outsourced, never diluted."
        crumbs={[{ label: "Services" }]}
        image={IMAGES.heroServices}
      />

      <section aria-labelledby="services-list" className="section bg-canvas">
        <div className="shell">
          <h2 id="services-list" className="sr-only">
            Our services
          </h2>

          <ul className="flex flex-col gap-6">
            {SERVICES.map((service, index) => (
              <li key={service.name}>
                <Link
                  href={service.href}
                  className="group grid gap-6 rounded-section border border-neutral-200 bg-surface p-8 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg lg:grid-cols-12 lg:items-center lg:p-10"
                >
                  <span className="flex items-center gap-5 lg:col-span-5">
                    <span className="font-display text-h3 leading-none text-brand-700">
                      0{index + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-12 w-px bg-neutral-300"
                    />
                    <span className="flex flex-col">
                      <service.icon
                        aria-hidden="true"
                        className="size-7 text-brand-700 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5"
                      />
                      <h3 className="mt-3 font-ui text-h4 font-bold text-navy-900">
                        {service.name}
                      </h3>
                    </span>
                  </span>

                  <span className="lg:col-span-5">
                    <span className="block text-body text-ink-muted">
                      {service.description}
                    </span>
                    <span className="mt-3 block text-caption text-ink-muted">
                      Delivered by{" "}
                      <span className="font-ui font-semibold text-navy-900">
                        {service.deliveredBy}
                      </span>
                    </span>
                  </span>

                  <span className="flex lg:col-span-2 lg:justify-end">
                    <span className="inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors group-hover:text-brand-700">
                      Learn more
                      <PiArrowUpRightBold
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Certifications />

      <CtaBanner />
    </>
  );
}
