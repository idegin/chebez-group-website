import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { COMPANY_WIDE_IMAGES } from "@/lib/images";
import { COMPANY_PROFILES } from "@/lib/companies";
import { SITE } from "@/lib/site";

type CrossPromoProps = {
  currentSlug: string;
};

export function CrossPromo({ currentSlug }: CrossPromoProps) {
  const others = COMPANY_PROFILES.filter(
    (company) => company.slug !== currentSlug,
  );

  return (
    <section
      aria-labelledby="cross-promo-title"
      className="section bg-navy-950 text-white"
    >
      <div className="shell">
        <p className="eyebrow text-brand-400">Part of {SITE.name}</p>
        <h2 id="cross-promo-title" className="mt-4 max-w-3xl text-h2 text-white">
          The other companies in the Group.
        </h2>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {others.map((company) => {
            const image = COMPANY_WIDE_IMAGES[company.slug];

            return (
              <li key={company.slug}>
                <Link
                  href={`/companies/${company.slug}`}
                  className="group relative isolate flex h-72 flex-col justify-end overflow-hidden rounded-section border border-white/10 p-8 transition-colors hover:border-brand-500/40"
                >
                  <Image
                    src={image.src}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/75 to-navy-950/30"
                  />

                  <span className="font-ui text-tiny tracking-eyebrow text-white/60 uppercase">
                    {company.industry}
                  </span>

                  <span className="mt-2 font-ui text-h4 font-bold text-white">
                    {company.shortName}
                  </span>

                  <span className="mt-3 max-w-md text-small text-white/75">
                    {company.motto}
                  </span>

                  <span className="mt-5 inline-flex items-center gap-2 font-ui text-caption font-semibold text-brand-400">
                    Visit {company.shortName}
                    <PiArrowUpRightBold
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
