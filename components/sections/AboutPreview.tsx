import { PiCheckCircleBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT, COMPANIES } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT_BAR: Record<string, string> = {
  brand: "bg-brand-500",
  navy: "bg-navy-800",
  lime: "bg-lime-500",
};

export function AboutPreview() {
  return (
    <section className="section bg-canvas">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.heading} />

          <div className="mt-6 flex flex-col gap-5">
            {ABOUT.body.map((paragraph) => (
              <p key={paragraph} className="max-w-reading text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-8 flex flex-col gap-3">
            {ABOUT.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <PiCheckCircleBold
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-600"
                />
                <span className="text-small text-navy-900">{point}</span>
              </li>
            ))}
          </ul>

          <Button href="/about" variant="secondary" size="lg" className="mt-9">
            Learn More About Us
          </Button>
        </div>

        <div className="lg:col-span-6">
          <div className="relative isolate overflow-hidden rounded-section border border-neutral-200 bg-surface p-8 shadow-md sm:p-10">
            <ArcMark
              strokeWidth={24}
              topClassName="stroke-navy-900/5"
              bottomClassName="stroke-brand-500/10"
              className="pointer-events-none absolute -top-20 -right-20 -z-10 size-72"
            />

            <p className="eyebrow text-ink-subtle">The Group Structure</p>

            <div className="mt-6 flex items-center gap-4 rounded-card bg-navy-900 p-5">
              <span className="font-ui text-h6 font-extrabold text-white">
                Chebez Group
              </span>
              <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-tiny text-white/70 uppercase">
                Parent
              </span>
            </div>

            <div className="mt-2 ml-6 border-l border-dashed border-neutral-300 pt-2 pl-6">
              <ul className="flex flex-col gap-3">
                {COMPANIES.map((company) => (
                  <li
                    key={company.slug}
                    className="relative flex items-center gap-4 rounded-card border border-neutral-200 bg-canvas p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -left-6 h-px w-6 bg-neutral-300"
                    />
                    <span
                      className={cn(
                        "h-10 w-1 shrink-0 rounded-full",
                        ACCENT_BAR[company.accent],
                      )}
                    />
                    <span className="min-w-0">
                      <span className="block font-ui text-small font-bold text-navy-900">
                        {company.shortName}
                      </span>
                      <span className="block text-caption text-ink-muted">
                        {company.industry}
                      </span>
                    </span>
                    <company.icon
                      aria-hidden="true"
                      className="ml-auto size-5 shrink-0 text-ink-subtle"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
