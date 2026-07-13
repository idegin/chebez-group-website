import { PiSealCheckBold } from "react-icons/pi";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ASSURANCES, CERTIFICATIONS } from "@/lib/site";

export function Certifications() {
  return (
    <section
      id="standards"
      aria-labelledby="standards-title"
      className="section bg-canvas"
    >
      <div className="shell">
        <SectionHeading
          id="standards-title"
          align="center"
          eyebrow="Standards & Assurance"
          title="Certified where it counts."
          description="Independent bodies check what we make before it reaches you. These are the certifications and commitments behind every order."
          className="mx-auto"
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((certification) => (
            <li
              key={certification.abbr}
              className="flex flex-col items-center gap-4 rounded-card border border-neutral-200 bg-surface p-8 text-center transition-shadow duration-300 hover:shadow-md"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <PiSealCheckBold aria-hidden="true" className="size-6" />
              </span>

              <h3 className="font-ui text-h4 font-extrabold tracking-tight text-navy-900">
                {certification.abbr}
              </h3>

              <p className="text-caption font-semibold text-ink-subtle">
                {certification.name}
              </p>

              <p className="text-small text-ink-muted">
                {certification.detail}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid gap-px overflow-hidden rounded-card border border-neutral-200 bg-neutral-200 md:grid-cols-3">
          {ASSURANCES.map((assurance) => (
            <li
              key={assurance.title}
              className="flex items-start gap-4 bg-surface p-7"
            >
              <assurance.icon
                aria-hidden="true"
                className="mt-0.5 size-6 shrink-0 text-brand-600"
              />
              <span>
                <span className="block font-ui text-h6 font-bold text-navy-900">
                  {assurance.title}
                </span>
                <span className="mt-1 block text-small text-ink-muted">
                  {assurance.description}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
