import { ViewTransition, type ReactNode } from "react";

/**
 * Gentle cross-fade between routes using React's <ViewTransition>.
 * Browsers without the View Transitions API simply navigate without animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="flex flex-1 flex-col">{children}</div>
    </ViewTransition>
  );
}
