import type { Metadata } from "next";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { COMPANY_PROFILES } from "@/lib/companies";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "The people who lead Chebez Group and its companies — Chebez Global Venture, IGA Global and Body Plant.",
  alternates: { canonical: "/leadership" },
};

const ACCENT: Record<string, { soft: string; text: string }> = {
  brand: { soft: "bg-brand-50 border-brand-200", text: "text-brand-700" },
  navy: { soft: "bg-navy-50 border-navy-200", text: "text-navy-800" },
  lime: { soft: "bg-lime-50 border-lime-200", text: "text-lime-800" },
};

export default function LeadershipPage() {
  const companiesWithLeaders = COMPANY_PROFILES.filter(
    (company) => company.leaders.length > 0,
  );

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="The people accountable for it."
        description="The Group is led by the people who built it — still close enough to the work to answer for it."
        crumbs={[{ label: "Leadership" }]}
        image={IMAGES.heroLeadership}
      />

      {companiesWithLeaders.map((company) => {
        const accent = ACCENT[company.accent];

        return (
          <section
            key={company.slug}
            aria-labelledby={`${company.slug}-leaders`}
            className="section border-b border-neutral-200 bg-canvas last:border-b-0"
          >
            <div className="shell">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="eyebrow text-brand-800">{company.industry}</p>
                  <h2
                    id={`${company.slug}-leaders`}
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

              <ul className="mt-12 grid gap-6 md:grid-cols-2">
                {company.leaders.map((leader) => (
                  <li
                    key={leader.name}
                    className="flex flex-col gap-6 rounded-card border border-neutral-200 bg-surface p-8 transition-shadow duration-300 hover:shadow-md sm:flex-row"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex size-20 shrink-0 items-center justify-center rounded-2xl border font-display text-h3",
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
                      <p
                        className={cn(
                          "mt-1 text-caption font-semibold",
                          accent.text,
                        )}
                      >
                        {leader.role}
                      </p>
                      <p className="mt-4 text-small text-ink-muted">
                        {leader.bio}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBanner />
    </>
  );
}
