import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <p className={cn("eyebrow", isDark ? "text-brand-400" : "text-brand-800")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 max-w-3xl text-h2",
          isDark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-reading text-lead",
            isDark ? "text-white/70" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
