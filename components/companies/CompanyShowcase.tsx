import Image from "next/image";
import { PiArrowRightBold, PiCheckBold } from "react-icons/pi";

import { Button } from "@/components/ui/Button";
import { COMPANY_WIDE_IMAGES } from "@/lib/images";
import type { CompanyProfile } from "@/lib/companies";
import { cn } from "@/lib/cn";

const ACCENT: Record<
  string,
  { text: string; rule: string; chipBorder: string; glow: string }
> = {
  brand: {
    text: "text-brand-400",
    rule: "bg-brand-500",
    chipBorder: "border-brand-500/40",
    glow: "bg-brand-500/15",
  },
  navy: {
    text: "text-navy-300",
    rule: "bg-navy-400",
    chipBorder: "border-navy-400/40",
    glow: "bg-navy-500/15",
  },
  lime: {
    text: "text-lime-400",
    rule: "bg-lime-500",
    chipBorder: "border-lime-500/40",
    glow: "bg-lime-500/15",
  },
};

type CompanyShowcaseProps = {
  company: CompanyProfile;
  index: number;
};

export function CompanyShowcase({ company, index }: CompanyShowcaseProps) {
  const accent = ACCENT[company.accent];
  const image = COMPANY_WIDE_IMAGES[company.slug];
  const flipped = index % 2 === 1;

  return (
    <section
      id={company.slug}
      aria-labelledby={`${company.slug}-title`}
      className="group relative isolate overflow-hidden border-t border-white/10 bg-navy-950"
    >
      <Image
        src={image.src}
        alt={image.alt}
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover opacity-40 transition-transform duration-1000 ease-out-soft group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10",
          flipped
            ? "bg-[linear-gradient(260deg,var(--color-navy-950)_18%,rgb(0_15_33/0.9)_52%,rgb(0_15_33/0.45)_100%)]"
            : "bg-[linear-gradient(100deg,var(--color-navy-950)_18%,rgb(0_15_33/0.9)_52%,rgb(0_15_33/0.45)_100%)]",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10 size-160 rounded-full blur-3xl",
          accent.glow,
          flipped ? "-right-40 -bottom-40" : "-top-40 -left-40",
        )}
      />

      <div className="shell relative py-24 lg:py-32">
        <div
          className={cn(
            "grid gap-12 lg:grid-cols-12 lg:gap-16",
            flipped && "lg:[direction:rtl]",
          )}
        >
          <div
            className={cn(
              "flex flex-col items-start lg:col-span-7",
              flipped && "lg:[direction:ltr]",
            )}
          >
            <span className="flex items-center gap-4">
              <span
                className={cn(
                  "font-display text-h2 leading-none",
                  accent.text,
                )}
              >
                0{index + 1}
              </span>
              <span
                aria-hidden="true"
                className={cn("h-px w-16 rounded-full", accent.rule)}
              />
              <span className="font-ui text-tiny tracking-eyebrow text-white/70 uppercase">
                {company.industry}
              </span>
            </span>

            <h2
              id={`${company.slug}-title`}
              className="mt-7 text-h1 text-white"
            >
              {company.shortName}
            </h2>

            <p
              className={cn(
                "mt-3 font-display text-lead italic",
                accent.text,
              )}
            >
              {company.motto}
            </p>

            <div className="mt-7 flex max-w-reading flex-col gap-5">
              {company.about.map((paragraph) => (
                <p key={paragraph} className="text-body text-white/75">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid w-full gap-8 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-white/50">Mission</dt>
                <dd className="mt-3 text-small text-white/80">
                  {company.mission}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-white/50">Vision</dt>
                <dd className="mt-3 text-small text-white/80">
                  {company.vision}
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={`/companies/${company.slug}`} size="lg">
                Explore {company.shortName}
                <PiArrowRightBold aria-hidden="true" className="size-4" />
              </Button>
              <Button href="/contact" variant="inverse" size="lg">
                Make an Enquiry
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "lg:col-span-5",
              flipped && "lg:[direction:ltr]",
            )}
          >
            <div className="rounded-section border border-white/10 bg-white/5 p-8 backdrop-blur-md">
              <h3 className="eyebrow text-white/50">What they offer</h3>

              <ul className="mt-6 flex flex-col gap-3">
                {company.services.map((service) => (
                  <li key={service} className="flex items-start gap-3">
                    <PiCheckBold
                      aria-hidden="true"
                      className={cn("mt-1 size-4 shrink-0", accent.text)}
                    />
                    <span className="text-small text-white/80">{service}</span>
                  </li>
                ))}
              </ul>

              <h3 className="eyebrow mt-10 text-white/50">Products</h3>

              <ul className="mt-5 flex flex-wrap gap-2">
                {company.products.map((product) => (
                  <li
                    key={product.name}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-caption text-white",
                      accent.chipBorder,
                    )}
                  >
                    <product.icon
                      aria-hidden="true"
                      className={cn("size-4", accent.text)}
                    />
                    {product.name}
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
