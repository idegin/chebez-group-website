import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { rail: string; chip: string; hover: string }> = {
  brand: {
    rail: "bg-brand-500",
    chip: "text-brand-800 bg-brand-50",
    hover: "hover:border-brand-300",
  },
  navy: {
    rail: "bg-navy-800",
    chip: "text-navy-800 bg-navy-50",
    hover: "hover:border-navy-300",
  },
  lime: {
    rail: "bg-lime-500",
    chip: "text-lime-900 bg-lime-50",
    hover: "hover:border-lime-400",
  },
};

export function ProductsShowcase() {
  return (
    <section className="section bg-canvas">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What We Make"
            title="Products built for industry, homes and health."
            description="From the mineral that goes into a building to the syrup that goes into a child's breakfast — every product carries the Group's name."
          />
          <Button href="/products" variant="secondary" className="shrink-0">
            View All Products
          </Button>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => {
            const accent = ACCENT[product.accent];

            return (
              <li key={product.name}>
                <Link
                  href={product.href}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-card border border-neutral-200 bg-surface p-7 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-md",
                    accent.hover,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 ease-out-soft group-hover:scale-x-100",
                      accent.rail,
                    )}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-ui text-h5 font-bold text-navy-900">
                      {product.name}
                    </h3>
                    <PiArrowUpRightBold
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-ink-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700"
                    />
                  </div>

                  <p className="mt-3 flex-1 text-small text-ink-muted">
                    {product.description}
                  </p>

                  <span
                    className={cn(
                      "mt-6 inline-flex w-fit rounded-full px-3 py-1 text-tiny uppercase",
                      accent.chip,
                    )}
                  >
                    {product.company}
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
