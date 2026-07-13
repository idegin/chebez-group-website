import Image from "next/image";
import { PiCheckCircleBold, PiMapPinBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";
import { ABOUT, CONTACT } from "@/lib/site";

export function AboutPreview() {
  return (
    <section
      aria-labelledby="about-title"
      className="section relative isolate overflow-hidden bg-canvas"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            id="about-title"
            eyebrow={ABOUT.eyebrow}
            title={ABOUT.heading}
          />

          <div className="mt-6 flex flex-col gap-5">
            {ABOUT.body.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-reading text-body text-ink-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-8 flex flex-col gap-3">
            {ABOUT.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <PiCheckCircleBold
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-700"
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
          <div className="relative pb-24 sm:pb-28">
            <ArcMark
              strokeWidth={24}
              topClassName="stroke-navy-900/5"
              bottomClassName="stroke-brand-500/10"
              className="pointer-events-none absolute -top-16 -right-12 -z-10 size-64"
            />

            <div className="overflow-hidden rounded-section shadow-lg">
              <Image
                src={IMAGES.aboutAerial.src}
                alt={IMAGES.aboutAerial.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="aspect-4/3 w-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-0 w-2/5 max-w-52 overflow-hidden rounded-card shadow-lg ring-8 ring-canvas">
              <Image
                src={IMAGES.aboutOperations.src}
                alt={IMAGES.aboutOperations.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 16vw, 36vw"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-4 flex max-w-64 items-start gap-3 rounded-floating bg-navy-900 p-5 shadow-lg">
              <PiMapPinBold
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-400"
              />
              <p className="font-ui text-caption leading-relaxed text-white">
                <span className="block font-bold">Head office</span>
                <span className="text-white/75">
                  {CONTACT.headOffice.area}, {CONTACT.headOffice.city} —{" "}
                  {CONTACT.headOffice.country}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
