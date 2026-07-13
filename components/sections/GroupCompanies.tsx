import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANIES } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<
  string,
  { icon: string; chip: string; hover: string; arc: string }
> = {
  brand: {
    icon: "text-brand-600",
    chip: "bg-brand-50 text-brand-800",
    hover: "hover:border-brand-300",
    arc: "stroke-brand-500/10",
  },
  navy: {
    icon: "text-navy-800",
    chip: "bg-navy-50 text-navy-800",
    hover: "hover:border-navy-300",
    arc: "stroke-navy-800/10",
  },
  lime: {
    icon: "text-lime-700",
    chip: "bg-lime-50 text-lime-900",
    hover: "hover:border-lime-400",
    arc: "stroke-lime-600/15",
  },
};

export function GroupCompanies() {
  return (
    <section id="companies" className="section bg-surface">
      <div className="shell">
        <SectionHeading
          eyebrow="Our Companies"
          title="Three businesses. One standard of quality."
          description="Each company in the Group runs independently, with its own market, leadership and products — held to a single standard."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((company) => {
            const accent = ACCENT[company.accent];

            return (
              <li key={company.slug}>
                <Link
                  href={company.href}
                  className={cn(
                    "group relative isolate flex h-full flex-col overflow-hidden rounded-card border border-neutral-200 bg-surface p-8 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lg",
                    accent.hover,
                  )}
                >
                  <ArcMark
                    strokeWidth={26}
                    topClassName="stroke-transparent"
                    bottomClassName={accent.arc}
                    className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 transition-transform duration-700 ease-out-soft group-hover:rotate-45"
                  />

                  <company.icon
                    aria-hidden="true"
                    className={cn("size-9", accent.icon)}
                  />

                  <span
                    className={cn(
                      "mt-6 inline-flex w-fit rounded-full px-3 py-1 text-tiny uppercase",
                      accent.chip,
                    )}
                  >
                    {company.industry}
                  </span>

                  <h3 className="mt-4 font-ui text-h4 font-bold text-navy-900">
                    {company.shortName}
                  </h3>

                  <p className="mt-1 font-display text-small text-ink-subtle italic">
                    {company.motto}
                  </p>

                  <p className="mt-4 text-small text-ink-muted">
                    {company.summary}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {company.offerings.map((offering) => (
                      <li
                        key={offering}
                        className="rounded-full border border-neutral-200 px-3 py-1 text-caption text-ink-muted"
                      >
                        {offering}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-2 pt-8 font-ui text-small font-semibold text-navy-900 transition-colors group-hover:text-brand-700">
                    Visit Company
                    <PiArrowUpRightBold
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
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
