import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="ATELIER — home"
      className={cn(
        "font-serif text-[1.35rem] leading-none font-normal tracking-[0.34em] transition-colors duration-500",
        className,
      )}
    >
      ATELIER
    </Link>
  );
}
