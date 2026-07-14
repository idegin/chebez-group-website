import Image from "next/image";
import Link from "next/link";
import { PiArrowRightBold, PiArrowUpRightBold } from "react-icons/pi";

import { Button } from "@/components/ui/Button";
import { PRODUCT_IMAGES } from "@/lib/images";
import { PRODUCTS } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT: Record<string, { rail: string; text: string }> = {
  brand: { rail: "bg-brand-500", text: "text-brand-400" },
  navy: { rail: "bg-navy-400", text: "text-navy-300" },
  lime: { rail: "bg-lime-500", text: "text-lime-400" },
};

// A 6-column bento: two wide, three medium, two wide. Seven products, no gaps.
const SPAN = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function ProductsShowcase() {
  return (
    <section
      aria-labelledby="products-title"
      className="section relative isolate overflow-hidden bg-navy-950"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-25"
      />

      <div className="shell-wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-brand-400">What We Make</p>
            <h2
              id="products-title"
              className="mt-4 max-w-3xl text-h2 text-white"
            >
              Products built for industry,{" "}
              <span className="font-display font-normal text-brand-400 italic">
                homes
              </span>{" "}
              and health.
            </h2>
            <p className="mt-5 max-w-reading text-lead text-white/70">
              From the mineral that goes into a building to the syrup that goes
              into a child&rsquo;s breakfast — every product carries the
              Group&rsquo;s name.
            </p>
          </div>

          <Button href="/products" variant="inverse" size="lg" className="shrink-0">
            View All Products
            <PiArrowRightBold aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {PRODUCTS.map((product, index) => {
            const accent = ACCENT[product.accent];
            const image = PRODUCT_IMAGES[product.name];
            const isWide = SPAN[index] === "lg:col-span-3";

            return (
              <li
                key={product.name}
                className={cn("reveal", SPAN[index])}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <Link
                  href={product.href}
                  className={cn(
                    "group relative isolate flex size-full flex-col justify-end overflow-hidden rounded-section p-7 lg:p-8",
                    isWide ? "min-h-88 lg:min-h-96" : "min-h-88 lg:min-h-112",
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-110"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/55 to-navy-950/10 transition-opacity duration-500 group-hover:from-navy-950 group-hover:via-navy-950/70"
                  />

                  <span
                    aria-hidden="true"
                    className={cn(
                      "mb-5 block h-1 w-10 origin-left rounded-full transition-all duration-500 ease-out-soft group-hover:w-20",
                      accent.rail,
                    )}
                  />

                  <span className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "font-ui text-tiny tracking-eyebrow uppercase",
                        accent.text,
                      )}
                    >
                      {product.company}
                    </span>
                    <PiArrowUpRightBold
                      aria-hidden="true"
                      className="size-5 shrink-0 text-white/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </span>

                  <h3
                    className={cn(
                      "mt-3 font-ui font-bold text-white",
                      isWide ? "text-h3" : "text-h4",
                    )}
                  >
                    {product.name}
                  </h3>

                  <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out-soft group-hover:grid-rows-[1fr] motion-reduce:grid-rows-[1fr]">
                    <span className="overflow-hidden">
                      <span className="block max-w-md pt-3 text-small text-white/80">
                        {product.description}
                      </span>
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
