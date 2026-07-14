import type { Metadata } from "next";
import Link from "next/link";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { NAV } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
      />
      <ArcMark
        strokeWidth={22}
        topClassName="stroke-white/5"
        bottomClassName="stroke-brand-500/12"
        className="animate-arc-spin pointer-events-none absolute -right-40 -bottom-40 -z-10 size-136"
      />

      <div className="shell relative py-24">
        <p className="font-display text-display leading-none text-brand-400">
          404
        </p>

        <h1 className="mt-6 max-w-2xl text-h1 text-white">
          That page is not here.
        </h1>

        <p className="mt-5 max-w-reading text-lead text-white/75">
          The link may be out of date, or the page may have moved. Here is the
          way back.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/contact" variant="inverse" size="lg">
            Contact Us
          </Button>
        </div>

        <nav aria-label="Site" className="mt-14 border-t border-white/10 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV.filter((item) => item.href !== "/").map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-ui text-small font-semibold text-white/70 transition-colors hover:text-brand-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
