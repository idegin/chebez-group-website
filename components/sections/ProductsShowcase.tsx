import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRightBold } from "react-icons/pi";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCT_IMAGES } from "@/lib/images";
import { PRODUCTS } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { chip: string; hover: string }> = {
  brand: {
    chip: "text-brand-800 bg-brand-50",
    hover: "hover:border-brand-300",
  },
  navy: {
    chip: "text-navy-800 bg-navy-50",
    hover: "hover:border-navy-300",
  },
  lime: {
    chip: "text-lime-900 bg-lime-50",
    hover: "hover:border-lime-400",
  },
};

export function ProductsShowcase() {
  return (
    <section aria-labelledby="products-title" className="section bg-canvas">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="products-title"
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
            const image = PRODUCT_IMAGES[product.name];

            return (
              <li key={product.name}>
                <Link
                  href={product.href}
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-card border border-neutral-200 bg-surface transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lg",
                    accent.hover,
                  )}
                >
                  <span className="relative block overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                    />
                  </span>

                  <span className="flex flex-1 flex-col p-7">
                    <span className="flex items-start justify-between gap-3">
                      <h3 className="font-ui text-h5 font-bold text-navy-900">
                        {product.name}
                      </h3>
                      <PiArrowUpRightBold
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-ink-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700"
                      />
                    </span>

                    <span className="mt-3 block flex-1 text-small text-ink-muted">
                      {product.description}
                    </span>

                    <span
                      className={cn(
                        "mt-6 inline-flex w-fit rounded-full px-3 py-1 text-tiny uppercase",
                        accent.chip,
                      )}
                    >
                      {product.company}
                    </span>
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
