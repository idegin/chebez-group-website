import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "light", className, priority }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-button",
        className,
      )}
    >
      <Image
        src={
          isDark ? "/brand/chebez-group-icon-white.png" : "/brand/icon.png"
        }
        alt=""
        width={442}
        height={442}
        priority={priority}
        sizes="40px"
        className="h-9 w-9 transition-transform duration-500 ease-out-soft group-hover:rotate-180 lg:h-10 lg:w-10"
      />
      <span
        className={cn(
          "font-ui text-h6 leading-none font-extrabold tracking-tight",
          isDark ? "text-white" : "text-navy-900",
        )}
      >
        Chebez{" "}
        <span className={isDark ? "text-brand-400" : "text-brand-700"}>
          Group
        </span>
      </span>
    </Link>
  );
}
