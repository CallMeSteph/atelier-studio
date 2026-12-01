import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index?: string;
  label: string;
  title: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
};

/** Editorial section header: indexed label above a serif headline. */
export function SectionHeading({
  index,
  label,
  title,
  id,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <p className="eyebrow flex items-center gap-4 text-muted">
        {index && <span className="text-bronze">{index}</span>}
        {index && <span aria-hidden className="h-px w-10 bg-line" />}
        <span>{label}</span>
      </p>
      <Heading id={id} className="text-display-md font-serif font-light text-balance">
        {title}
      </Heading>
    </div>
  );
}
