import Image from "next/image";
import { PiArrowRightBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { GROUP_STATS, SITE } from "@/lib/site";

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
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-navy-950)_10%,rgb(1_35_63/0.9)_45%,rgb(0_15_33/0.55)_100%)]"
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

      <div className="shell relative py-24 lg:py-32 xl:py-40">
        <div className="flex max-w-3xl flex-col items-start">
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
      </div>
    </section>
  );
}
