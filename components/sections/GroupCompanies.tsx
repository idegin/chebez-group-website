import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_IMAGES } from "@/lib/images";
import { COMPANIES } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { chip: string; hover: string }> = {
  brand: {
    chip: "bg-brand-50 text-brand-800",
    hover: "hover:border-brand-300",
  },
  navy: {
    chip: "bg-navy-50 text-navy-800",
    hover: "hover:border-navy-300",
  },
  lime: {
    chip: "bg-lime-50 text-lime-900",
    hover: "hover:border-lime-400",
  },
};

export function GroupCompanies() {
  return (
    <section
      id="companies"
      aria-labelledby="companies-title"
      className="section bg-surface"
    >
      <div className="shell">
        <SectionHeading
          id="companies-title"
          eyebrow="Our Companies"
          title="Three businesses. One standard of quality."
          description="Each company in the Group runs independently, with its own market, leadership and products — held to a single standard."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((company) => {
            const accent = ACCENT[company.accent];
            const image = COMPANY_IMAGES[company.slug];

            return (
              <li key={company.slug}>
                <Link
                  href={company.href}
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
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-navy-950/10 to-transparent"
                    />
                    <company.icon
                      aria-hidden="true"
                      className="absolute bottom-4 left-5 size-8 text-white"
                    />
                  </span>

                  <span className="flex flex-1 flex-col p-8">
                    <span
                      className={cn(
                        "inline-flex w-fit rounded-full px-3 py-1 text-tiny uppercase",
                        accent.chip,
                      )}
                    >
                      {company.industry}
                    </span>

                    <h3 className="mt-4 font-ui text-h4 font-bold text-navy-900">
                      {company.shortName}
                    </h3>

                    <span className="mt-1 block font-display text-small text-ink-subtle italic">
                      {company.motto}
                    </span>

                    <span className="mt-4 block text-small text-ink-muted">
                      {company.summary}
                    </span>

                    <span className="mt-6 flex flex-wrap gap-2">
                      {company.offerings.map((offering) => (
                        <span
                          key={offering}
                          className="rounded-full border border-neutral-200 px-3 py-1 text-caption text-ink-muted"
                        >
                          {offering}
                        </span>
                      ))}
                    </span>

                    <span className="mt-auto inline-flex items-center gap-2 pt-8 font-ui text-small font-semibold text-navy-900 transition-colors group-hover:text-brand-700">
                      Visit Company
                      <PiArrowUpRightBold
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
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
}
