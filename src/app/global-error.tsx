"use client";

/**
 * Last-resort error boundary that replaces the root layout. Uses inline
 * styles because global CSS may not be available here.
 */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f4f0e8",
          color: "#1c1b19",
          fontFamily: "Georgia, serif",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "32rem" }}>
          <p style={{ letterSpacing: "0.3em", fontSize: "0.75rem" }}>ATELIER</p>
          <h1 style={{ fontWeight: 300, fontSize: "2.5rem", lineHeight: 1.1 }}>
            Something went wrong.
          </h1>
          <p style={{ fontFamily: "system-ui, sans-serif", color: "#6b655b", lineHeight: 1.6 }}>
            The site failed to load. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              padding: "0.9rem 1.6rem",
              background: "#1c1b19",
              color: "#f4f0e8",
              border: 0,
              cursor: "pointer",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
