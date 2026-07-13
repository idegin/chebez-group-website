import { PiArrowRightBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/site";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="section bg-canvas">
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-section bg-brand-500 px-8 py-16 sm:px-14 lg:px-20 lg:py-24">
          <ArcMark
            strokeWidth={24}
            topClassName="stroke-navy-950/10"
            bottomClassName="stroke-white/20"
            className="animate-arc-spin pointer-events-none absolute -top-24 -right-24 -z-10 size-96 lg:size-128"
          />

          <div className="max-w-2xl">
            <p className="eyebrow text-navy-950/70">Let&rsquo;s work together</p>

            <h2 id="cta-title" className="mt-4 text-h1 text-navy-950">
              Let&rsquo;s build the{" "}
              <span className="font-display font-normal italic">future</span>{" "}
              together.
            </h2>

            <p className="mt-5 max-w-reading text-lead text-navy-950/75">
              Whether you need bulk supply, a property partner, or shelf space for
              a product people trust — start with a conversation.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/contact" variant="on-brand" size="lg">
                Contact Us
                <PiArrowRightBold aria-hidden="true" className="size-4" />
              </Button>

              <a
                href={`tel:${CONTACT.phones[0]}`}
                className="inline-flex h-14 items-center justify-center rounded-button border border-navy-950/25 px-8 font-ui text-small font-semibold tracking-button text-navy-950 transition-colors hover:bg-navy-950/10"
              >
                Call {CONTACT.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
