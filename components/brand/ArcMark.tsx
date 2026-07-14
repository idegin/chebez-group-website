import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

type ArcMarkProps = {
  className?: string;
  topClassName?: string;
  bottomClassName?: string;
  strokeWidth?: number;
  style?: CSSProperties;
};

export function ArcMark({
  className,
  topClassName = "stroke-navy-900",
  bottomClassName = "stroke-brand-500",
  strokeWidth = 44,
  style,
}: ArcMarkProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={cn("shrink-0", className)}
    >
      <path
        d="M38 100A62 62 0 0 1 158.26 78.79"
        strokeWidth={strokeWidth}
        className={topClassName}
      />
      <path
        d="M162 100A62 62 0 0 1 41.74 121.21"
        strokeWidth={strokeWidth}
        className={bottomClassName}
      />
    </svg>
  );
}
