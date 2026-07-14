import Image from "next/image";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";
import { INDUSTRIES } from "@/lib/site";

export function Industries() {
  return (
    <section
      aria-labelledby="industries-title"
      className="section relative isolate overflow-hidden bg-navy-950"
    >
      <Image
        src={IMAGES.industriesBackdrop.src}
        alt=""
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-navy-950 via-navy-950/85 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
      />
      <ArcMark
        strokeWidth={22}
        topClassName="stroke-white/5"
        bottomClassName="stroke-brand-500/10"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-136"
      />

      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="industries-title"
            tone="dark"
            eyebrow="Where We Operate"
            title="Six industries, one operating philosophy."
            description="The Group works where the basics are decided — what industry is built with, where people live, and what they consume."
          />
          <Button href="/services" variant="inverse" className="shrink-0">
            See What We Do
          </Button>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-section border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.name}
              className="group flex flex-col gap-4 bg-navy-950/85 p-8 backdrop-blur-md transition-colors duration-300 hover:bg-navy-900"
            >
              <industry.icon
                aria-hidden="true"
                className="size-9 text-brand-400 transition-transform duration-300 ease-out-soft group-hover:-translate-y-1"
              />
              <h3 className="font-ui text-h5 font-bold text-white">
                {industry.name}
              </h3>
              <p className="text-small text-white/60">{industry.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
