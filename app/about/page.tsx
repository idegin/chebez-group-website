import type { Metadata } from "next";
import Image from "next/image";

import { Industries } from "@/components/sections/Industries";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { GROUP_PURPOSE, GROUP_STATS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Chebez Group is the parent company behind Chebez Global Venture, IGA Global and Body Plant — three independent businesses held to one standard of quality, from a base in Abuja.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Group"
        title="One group, three companies, a single standard."
        description={SITE.shortDescription}
        crumbs={[{ label: "About" }]}
        image={IMAGES.heroAbout}
      >
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
          {GROUP_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dd className="order-1 font-display text-h1 leading-none text-brand-400">
                {stat.value}
              </dd>
              <dt className="order-2 font-ui text-caption font-semibold text-white">
                {stat.label}
              </dt>
              <dd className="order-3 text-caption text-white/60">
                {stat.detail}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-labelledby="story-title" className="section bg-canvas">
        <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-800">Our Story</p>
            <h2 id="story-title" className="mt-4 text-h2 text-navy-900">
              How the Group came together.
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              {GROUP_PURPOSE.story.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-reading text-body text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Button
              href="/companies"
              variant="secondary"
              size="lg"
              className="mt-9"
            >
              Meet the Companies
            </Button>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-section shadow-lg">
              <Image
                src={IMAGES.aboutAerial.src}
                alt={IMAGES.aboutAerial.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="purpose-title"
        className="section bg-surface"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Mission & Vision</p>
          <h2 id="purpose-title" className="mt-4 text-h2 text-navy-900">
            What the Group is for.
          </h2>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-section border border-brand-200 bg-brand-50 p-10">
              <h3 className="eyebrow text-brand-800">Mission</h3>
              <p className="mt-5 text-lead text-navy-900">
                {GROUP_PURPOSE.mission}
              </p>
            </div>

            <div className="rounded-section border border-neutral-200 bg-canvas p-10">
              <h3 className="eyebrow text-ink-muted">Vision</h3>
              <p className="mt-5 text-lead text-navy-900">
                {GROUP_PURPOSE.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Industries />

      <WhyChooseUs />

      <section
        aria-labelledby="governance-title"
        className="section bg-canvas"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-800">Corporate Governance</p>
            <h2 id="governance-title" className="mt-4 text-h2 text-navy-900">
              How the Group holds itself together.
            </h2>
            <p className="mt-5 max-w-reading text-body text-ink-muted">
              Three independent companies only work as a group if the rules are
              the same for all of them. These are the rules.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {GROUP_PURPOSE.governance.map((principle) => (
              <li
                key={principle.title}
                className="rounded-card border border-neutral-200 bg-surface p-8 transition-shadow duration-300 hover:shadow-md"
              >
                <h3 className="font-ui text-h6 font-bold text-navy-900">
                  {principle.title}
                </h3>
                <p className="mt-3 text-small text-ink-muted">
                  {principle.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
