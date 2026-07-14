import { PiPlusBold } from "react-icons/pi";

import type { Faq } from "@/lib/companies";

type AccordionProps = {
  items: Faq[];
  name?: string;
};

export function Accordion({ items, name }: AccordionProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <details
            key={item.question}
            name={name}
            className="group rounded-card border border-neutral-200 bg-surface transition-colors open:border-brand-300 hover:border-neutral-400"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-ui text-h6 font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
              {item.question}
              <PiPlusBold
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-700 transition-transform duration-300 ease-out-soft group-open:rotate-45"
              />
            </summary>
            <p className="px-6 pb-6 text-small text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
