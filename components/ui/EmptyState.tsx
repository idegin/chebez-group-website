import { PiCompassBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Button } from "@/components/ui/Button";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden rounded-section border border-neutral-200 bg-surface px-8 py-20 text-center">
      <ArcMark
        strokeWidth={26}
        topClassName="stroke-navy-900/5"
        bottomClassName="stroke-brand-500/10"
        className="pointer-events-none absolute -top-16 -right-16 -z-10 size-64"
      />

      <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <PiCompassBold aria-hidden="true" className="size-7" />
      </span>

      <h3 className="mt-6 font-ui text-h4 font-bold text-navy-900">{title}</h3>

      <p className="mt-4 max-w-md text-body text-ink-muted">{description}</p>

      <Button href={actionHref} size="lg" className="mt-8">
        {actionLabel}
      </Button>
    </div>
  );
}
