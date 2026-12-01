import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

type PageIntroProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
};

/** Opening block for inner pages: label, oversized serif title and lede. */
export function PageIntro({ label, title, intro, aside }: PageIntroProps) {
  return (
    <Container as="header" className="pt-36 pb-16 sm:pt-40 lg:pt-52 lg:pb-24">
      <p className="eyebrow animate-fade-up text-muted">{label}</p>
      <h1
        className="text-display-xl mt-8 max-w-[14ch] animate-fade-up font-serif font-light text-balance"
        style={{ animationDelay: "80ms" }}
      >
        {title}
      </h1>
      {(intro || aside) && (
        <div
          className="mt-12 grid animate-fade-up gap-10 lg:mt-16 lg:grid-cols-12"
          style={{ animationDelay: "160ms" }}
        >
          {intro && (
            <div className="max-w-xl text-lg leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7">
              {intro}
            </div>
          )}
          {aside && <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">{aside}</div>}
        </div>
      )}
    </Container>
  );
}
