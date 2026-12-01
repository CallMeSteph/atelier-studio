"use client";

import { useEffect, useRef, type CSSProperties, type HTMLAttributes, type Ref } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Delay in milliseconds, for gentle staggering. */
  delay?: number;
  as?: "div" | "li" | "section" | "figure";
};

/**
 * Fades content up once it enters the viewport. The hidden state is applied
 * purely in CSS (only when scripting is enabled and motion is allowed), so
 * content is never lost without JavaScript or with reduced motion.
 */
export function Reveal({ delay = 0, as: Tag = "div", style, children, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // Polymorphic ref: every allowed tag is an HTMLElement.
      ref={ref as Ref<never>}
      data-reveal=""
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
      {...props}
    >
      {children}
    </Tag>
  );
}
