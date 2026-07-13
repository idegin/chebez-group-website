import Image from "next/image";
import Link from "next/link";
import { PiArrowRightBold, PiArrowUpRightBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { COMPANIES, GROUP_STATS, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT_TEXT: Record<string, string> = {
  brand: "text-brand-400",
  navy: "text-navy-300",
  lime: "text-lime-400",
};

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <Image
        src={IMAGES.hero.src}
        alt=""
        priority
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,var(--color-navy-950)_16%,rgb(1_35_63/0.93)_52%,rgb(0_15_33/0.8)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-144 rounded-full bg-brand-500/10 blur-3xl"
      />

      <ArcMark
        strokeWidth={22}
        topClassName="stroke-white/6"
        bottomClassName="stroke-brand-500/12"
        className="animate-arc-spin pointer-events-none absolute -right-40 -bottom-48 -z-10 size-136 lg:-right-32 lg:size-184 xl:size-216"
      />

      <div className="shell relative grid gap-16 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28 xl:py-32">
        <div className="flex flex-col items-start lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-2 font-ui text-tiny font-semibold tracking-eyebrow text-white/80 uppercase backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="inline-flex size-1.5 rounded-full bg-brand-500"
            />
            {SITE.name} — {SITE.foundingLocation}
          </p>

          <h1 id="hero-title" className="mt-7 text-display text-white">
            Building Businesses That{" "}
            <span className="font-display font-normal text-brand-400 italic">
              Create
            </span>{" "}
            Lasting Value
          </h1>

          <p className="mt-6 max-w-reading text-lead text-white/80">
            {SITE.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/companies" size="lg">
              Explore Our Companies
              <PiArrowRightBold aria-hidden="true" className="size-4" />
            </Button>
            <Button href="/contact" variant="inverse" size="lg">
              Contact Us
            </Button>
          </div>

          <dl className="mt-14 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {GROUP_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dd className="order-1 font-display text-h1 leading-none text-brand-400">
                  {stat.value}
                </dd>
                <dt className="order-2 font-ui text-caption font-semibold text-white">
                  {stat.label}
                </dt>
                <dd className="order-3 text-caption text-white/60">
                  {stat.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <h2 className="eyebrow text-brand-400">The Group</h2>

          <ul className="mt-5 flex flex-col">
            {COMPANIES.map((company) => (
              <li key={company.slug}>
                <Link
                  href={company.href}
                  className="group flex items-start gap-4 border-t border-white/10 py-6 transition-colors last:border-b hover:border-brand-500/40"
                >
                  <company.icon
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5",
                      ACCENT_TEXT[company.accent],
                    )}
                  />

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-ui text-h6 font-bold text-white">
                        {company.shortName}
                      </span>
                      <PiArrowUpRightBold
                        aria-hidden="true"
                        className="size-4 shrink-0 text-white/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-400"
                      />
                    </span>
                    <span className="mt-1 block text-caption text-white/60">
                      {company.industry}
                    </span>
                    <span className="mt-3 block text-caption leading-relaxed text-white/75">
                      {company.summary}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
