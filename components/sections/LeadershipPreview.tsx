import Image from "next/image";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";
import { LEADERS } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { ring: string; text: string; arc: string }> = {
  brand: {
    ring: "bg-brand-50 border-brand-200",
    text: "text-brand-800",
    arc: "stroke-brand-500/20",
  },
  navy: {
    ring: "bg-navy-50 border-navy-200",
    text: "text-navy-800",
    arc: "stroke-navy-800/20",
  },
  lime: {
    ring: "bg-lime-50 border-lime-200",
    text: "text-lime-900",
    arc: "stroke-lime-600/25",
  },
};

export function LeadershipPreview() {
  return (
    <section aria-labelledby="leadership-title" className="section bg-canvas">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="leadership-title"
            eyebrow="Leadership"
            title="The people accountable for it."
            description="The Group is led by the people who built it — still close enough to the work to answer for it."
          />

          <div className="mt-9 overflow-hidden rounded-section shadow-md">
            <Image
              src={IMAGES.leadership.src}
              alt={IMAGES.leadership.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="aspect-4/3 w-full object-cover"
            />
          </div>

          <Button
            href="/leadership"
            variant="secondary"
            size="lg"
            className="mt-8"
          >
            Meet Our Leadership
          </Button>
        </div>

        <ul className="flex flex-col gap-6 lg:col-span-7">
          {LEADERS.map((leader) => {
            const accent = ACCENT[leader.accent];

            return (
              <li
                key={leader.name}
                className="relative isolate flex flex-col gap-5 overflow-hidden rounded-card border border-neutral-200 bg-surface p-7 transition-shadow duration-300 hover:shadow-md sm:flex-row sm:gap-6"
              >
                <ArcMark
                  strokeWidth={26}
                  topClassName="stroke-transparent"
                  bottomClassName={accent.arc}
                  className="pointer-events-none absolute -right-12 -bottom-12 -z-10 size-40"
                />

                <span
                  className={cn(
                    "inline-flex size-16 shrink-0 items-center justify-center rounded-2xl border font-display text-h4",
                    accent.ring,
                    accent.text,
                  )}
                  aria-hidden="true"
                >
                  {leader.initials}
                </span>

                <div className="min-w-0">
                  <h3 className="font-ui text-h5 font-bold text-navy-900">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-caption font-semibold text-brand-700">
                    {leader.role}
                  </p>
                  <p className="text-caption text-ink-subtle">{leader.company}</p>
                  <p className="mt-4 text-small text-ink-muted">{leader.bio}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
