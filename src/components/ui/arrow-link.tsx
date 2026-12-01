import Link, { type LinkProps } from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ArrowLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  /** `text`: underlined inline link. `solid` / `outline`: rectangular buttons. */
  variant?: "text" | "solid" | "outline" | "light";
  icon?: "right" | "up-right";
};

const variants = {
  text: "gap-3 border-b border-current pb-1.5 text-sm tracking-wide hover:text-bronze",
  solid:
    "gap-4 bg-ink px-7 py-4 text-sm tracking-wide text-canvas hover:bg-bronze-deep",
  outline:
    "gap-4 border border-ink px-7 py-4 text-sm tracking-wide hover:bg-ink hover:text-canvas",
  light:
    "gap-4 border border-canvas/70 px-7 py-4 text-sm tracking-wide text-canvas hover:bg-canvas hover:text-ink",
} as const;

export function ArrowLink({
  children,
  className,
  variant = "text",
  icon = "right",
  ...props
}: ArrowLinkProps) {
  const Icon = icon === "right" ? ArrowRight : ArrowUpRight;
  return (
    <Link
      className={cn(
        "group inline-flex items-center transition-colors duration-500 ease-atelier",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <Icon
        aria-hidden
        strokeWidth={1.25}
        className={cn(
          "size-4 shrink-0 transition-transform duration-500 ease-atelier",
          icon === "right"
            ? "group-hover:translate-x-1"
            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        )}
      />
    </Link>
  );
}
