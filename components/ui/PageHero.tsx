import Image from "next/image";
import type { ReactNode } from "react";

import { ArcMark } from "@/components/brand/ArcMark";
import { Breadcrumb, type Crumb } from "@/components/ui/Breadcrumb";
import type { Media } from "@/lib/images";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  image: Media;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  image,
  children,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <Image
        src={image.src}
        alt={image.alt}
        priority
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-navy-950)_12%,rgb(1_35_63/0.92)_50%,rgb(0_15_33/0.7)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-25"
      />
      <ArcMark
        strokeWidth={22}
        topClassName="stroke-white/5"
        bottomClassName="stroke-brand-500/12"
        className="pointer-events-none absolute -right-32 -bottom-40 -z-10 size-120 lg:size-160"
      />

      <div className="shell relative py-14 lg:py-20">
        <Breadcrumb items={crumbs} />

        <p className="eyebrow mt-8 text-brand-400">{eyebrow}</p>

        <h1 id="page-title" className="mt-4 max-w-4xl text-h1 text-white">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-reading text-lead text-white/75">
            {description}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
