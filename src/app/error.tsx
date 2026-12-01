"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

import { Container } from "@/components/ui/container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex flex-1 flex-col justify-center pt-36 pb-24 lg:pt-44">
      <p className="eyebrow text-muted">
        <span className="text-bronze">Error</span> — Something went wrong
      </p>
      <h1 className="text-display-lg mt-8 max-w-[14ch] font-serif font-light">
        We couldn’t load this page.
      </h1>
      <p className="mt-8 max-w-md leading-relaxed text-muted">
        An unexpected problem occurred. Please try again — if it persists, return to the home
        page and continue from there.
      </p>
      <div className="mt-12 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-3 bg-ink px-7 py-4 text-sm tracking-wide text-canvas transition-colors duration-500 hover:bg-bronze-deep"
        >
          <RotateCcw aria-hidden strokeWidth={1.25} className="size-4" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center border border-ink px-7 py-4 text-sm tracking-wide transition-colors duration-500 hover:bg-ink hover:text-canvas"
        >
          Return home
        </Link>
      </div>
      {error.digest && <p className="mt-10 text-xs text-muted">Reference: {error.digest}</p>}
    </Container>
  );
}
