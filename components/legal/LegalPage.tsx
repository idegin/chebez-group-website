import { ArcMark } from "@/components/brand/ArcMark";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

type Section = {
  heading: string;
  body: string[];
};

type LegalPageProps = {
  title: string;
  crumbLabel: string;
  intro: string;
  sections: Section[];
};

export function LegalPage({
  title,
  crumbLabel,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
        />
        <ArcMark
          strokeWidth={24}
          topClassName="stroke-white/5"
          bottomClassName="stroke-brand-500/10"
          className="pointer-events-none absolute -right-24 -bottom-32 -z-10 size-96"
        />

        <div className="shell relative py-14 lg:py-20">
          <Breadcrumb items={[{ label: crumbLabel }]} />

          <h1 className="mt-10 max-w-3xl text-h1 text-white">{title}</h1>

          <p className="mt-5 max-w-reading text-lead text-white/75">{intro}</p>
        </div>
      </header>

      <div className="section bg-canvas">
        <div className="shell">
          <div className="mx-auto max-w-reading">
            {sections.map((section) => (
              <section key={section.heading} className="mb-12 last:mb-0">
                <h2 className="mb-5 text-h3 text-navy-900">{section.heading}</h2>

                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mb-5 text-body text-ink-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
