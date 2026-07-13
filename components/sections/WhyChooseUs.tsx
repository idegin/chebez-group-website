import Image from "next/image";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";
import { VALUES } from "@/lib/site";

export function WhyChooseUs() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="section relative isolate overflow-hidden bg-navy-900"
    >
      <Image
        src={IMAGES.valuesTexture.src}
        alt=""
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-navy-900 via-navy-900/90 to-teal-950/90"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 -z-10 size-160 rounded-full bg-brand-500/5 blur-3xl"
      />

      <div className="shell">
        <SectionHeading
          id="values-title"
          tone="dark"
          align="center"
          eyebrow="Why Chebez Group"
          title="The standards we refuse to move on."
          description="Six commitments that hold across every company, every product, and every market we serve."
          className="mx-auto"
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value) => (
            <li
              key={value.name}
              className="group flex flex-col gap-4 rounded-card border border-white/10 bg-white/3 p-8 backdrop-blur-md transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white/6"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-400 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-on-brand">
                <value.icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-ui text-h5 font-bold text-white">
                {value.name}
              </h3>
              <p className="text-small text-white/60">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
