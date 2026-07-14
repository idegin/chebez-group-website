"use client";

import Image from "next/image";
import { useState } from "react";
import { PiArrowDownBold } from "react-icons/pi";

import { COMPANY_WIDE_IMAGES } from "@/lib/images";
import { COMPANY_PROFILES } from "@/lib/companies";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { rule: string; text: string }> = {
  brand: { rule: "bg-brand-500", text: "text-brand-400" },
  navy: { rule: "bg-navy-400", text: "text-navy-300" },
  lime: { rule: "bg-lime-500", text: "text-lime-400" },
};

export function CompanyTriptych() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <ul className="flex h-[32rem] flex-col gap-1 lg:h-[36rem] lg:flex-row">
      {COMPANY_PROFILES.map((company, index) => {
        const image = COMPANY_WIDE_IMAGES[company.slug];
        const accent = ACCENT[company.accent];
        const isActive = active === company.slug;
        const isDimmed = active !== null && !isActive;

        return (
          <li
            key={company.slug}
            onMouseEnter={() => setActive(company.slug)}
            onMouseLeave={() => setActive(null)}
            className={cn(
              "group relative isolate min-h-0 overflow-hidden transition-all duration-700 ease-out-soft",
              isActive ? "lg:grow-[1.9]" : "lg:grow",
              "grow",
            )}
          >
            <a
              href={`#${company.slug}`}
              className="flex size-full flex-col justify-end p-6 focus-visible:outline-offset-[-4px] lg:p-8"
            >
              <Image
                src={image.src}
                alt=""
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn(
                  "absolute inset-0 -z-20 size-full object-cover transition-all duration-700 ease-out-soft",
                  isActive && "scale-105",
                  isDimmed && "grayscale",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 transition-opacity duration-700",
                  "bg-linear-to-t from-navy-950 via-navy-950/70 to-navy-950/30",
                  isDimmed ? "opacity-95" : "opacity-80",
                )}
              />

              <span
                aria-hidden="true"
                className={cn(
                  "mb-5 block h-1 origin-left rounded-full transition-all duration-500 ease-out-soft",
                  accent.rule,
                  isActive ? "w-20" : "w-10",
                )}
              />

              <span className="flex items-baseline gap-3">
                <span
                  className={cn(
                    "font-display text-h4 leading-none",
                    accent.text,
                  )}
                >
                  0{index + 1}
                </span>
                <span className="font-ui text-tiny tracking-eyebrow text-white/60 uppercase">
                  {company.industry}
                </span>
              </span>

              <span className="mt-3 block font-ui text-h3 font-bold text-white">
                {company.shortName}
              </span>

              <span
                className={cn(
                  "block max-w-md overflow-hidden text-small text-white/75 transition-all duration-500 ease-out-soft",
                  isActive
                    ? "mt-4 max-h-32 opacity-100"
                    : "mt-0 max-h-0 opacity-0 lg:max-h-0",
                )}
              >
                {company.motto}
              </span>

              <span className="mt-5 inline-flex items-center gap-2 font-ui text-caption font-semibold text-white">
                Read the story
                <PiArrowDownBold
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
