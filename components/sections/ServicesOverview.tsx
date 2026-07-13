import Link from "next/link";
import { PiArrowRightBold, PiCheckBold } from "react-icons/pi";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANIES } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { icon: string; rule: string }> = {
  brand: { icon: "text-brand-600", rule: "bg-brand-500" },
  navy: { icon: "text-navy-800", rule: "bg-navy-800" },
  lime: { icon: "text-lime-700", rule: "bg-lime-500" },
};

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="section bg-surface">
      <div className="shell">
        <SectionHeading
          id="services-title"
          eyebrow="What We Do"
          title="Services across manufacturing, property and food."
          description="Every service below is delivered by the company that specialises in it — never outsourced, never diluted."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {COMPANIES.map((company) => {
            const accent = ACCENT[company.accent];

            return (
              <div key={company.slug} className="flex flex-col">
                <span
                  aria-hidden="true"
                  className={cn("h-1 w-12 rounded-full", accent.rule)}
                />

                <h3 className="mt-6 font-ui text-h5 font-bold text-navy-900">
                  {company.shortName}
                </h3>
                <p className="mt-1 text-caption text-ink-subtle uppercase">
                  {company.industry}
                </p>

                <ul className="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6">
                  {company.services.map((service) => (
                    <li key={service} className="flex items-start gap-3">
                      <PiCheckBold
                        aria-hidden="true"
                        className={cn("mt-1 size-4 shrink-0", accent.icon)}
                      />
                      <span className="text-small text-ink-muted">{service}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={company.href}
                  className="group mt-8 inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors hover:text-brand-700"
                >
                  Explore {company.shortName}
                  <PiArrowRightBold
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
