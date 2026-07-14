import Link from "next/link";
import { PiCaretRightBold } from "react-icons/pi";

import { SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
};

export function Breadcrumb({ items, tone = "dark", className }: BreadcrumbProps) {
  const isDark = tone === "dark";
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${SITE.url}${crumb.href}` } : {}),
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1;

            return (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 && (
                  <PiCaretRightBold
                    aria-hidden="true"
                    className={cn(
                      "size-3 shrink-0",
                      isDark ? "text-white/40" : "text-ink-subtle",
                    )}
                  />
                )}

                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className={cn(
                      "font-ui text-caption font-medium transition-colors",
                      isDark
                        ? "text-white/70 hover:text-brand-400"
                        : "text-ink-muted hover:text-brand-700",
                    )}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(
                      "font-ui text-caption font-semibold",
                      isDark ? "text-white" : "text-navy-900",
                    )}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
