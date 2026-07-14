import { ArcMark } from "@/components/brand/ArcMark";
import { cn } from "@/lib/cn";

const SCHEMES = [
  {
    surface: "bg-navy-900",
    glow: "bg-brand-500/20",
    arcTop: "stroke-white/10",
    arcBottom: "stroke-brand-500/40",
    label: "text-brand-400",
  },
  {
    surface: "bg-teal-950",
    glow: "bg-lime-500/20",
    arcTop: "stroke-white/8",
    arcBottom: "stroke-lime-500/40",
    label: "text-lime-400",
  },
  {
    surface: "bg-brand-800",
    glow: "bg-lime-400/20",
    arcTop: "stroke-white/12",
    arcBottom: "stroke-white/35",
    label: "text-brand-100",
  },
  {
    surface: "bg-navy-950",
    glow: "bg-navy-500/25",
    arcTop: "stroke-brand-500/25",
    arcBottom: "stroke-white/12",
    label: "text-navy-200",
  },
];

function hash(seed: string) {
  let value = 0;
  for (let i = 0; i < seed.length; i += 1) {
    value = (value * 31 + seed.charCodeAt(i)) % 100000;
  }
  return value;
}

type PlaceholderThumbProps = {
  seed: string;
  label?: string;
  className?: string;
};

export function PlaceholderThumb({
  seed,
  label,
  className,
}: PlaceholderThumbProps) {
  const value = hash(seed);
  const scheme = SCHEMES[value % SCHEMES.length];
  const rotation = (value % 8) * 45;
  const offset = 12 + (value % 5) * 7;

  return (
    <div
      role="img"
      aria-label={label ? `${label} — illustrated placeholder` : "Illustrated placeholder"}
      className={cn(
        "relative isolate flex size-full items-end overflow-hidden",
        scheme.surface,
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute -top-1/3 -right-1/4 -z-10 size-3/4 rounded-full blur-3xl",
          scheme.glow,
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.18)_1px,transparent_0)] bg-size-[26px_26px] opacity-40"
      />

      <ArcMark
        strokeWidth={26}
        topClassName={scheme.arcTop}
        bottomClassName={scheme.arcBottom}
        className="pointer-events-none absolute -z-10 size-[130%]"
        style={{
          top: `-${offset}%`,
          right: `-${offset}%`,
          transform: `rotate(${rotation}deg)`,
        }}
      />

      {label && (
        <span
          className={cn(
            "eyebrow relative m-6 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-sm",
            scheme.label,
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
