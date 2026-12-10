import type { Metadata } from "next";

import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="grid flex-1 items-center gap-12 pt-36 pb-24 lg:grid-cols-12 lg:pt-44">
      <div className="lg:col-span-6">
        <p className="eyebrow text-muted">
          <span className="text-bronze">404</span> — Page not found
        </p>
        <h1 className="text-display-lg mt-8 font-serif font-light">
          This room <em>doesn’t exist</em> — yet.
        </h1>
        <p className="mt-8 max-w-md leading-relaxed text-muted">
          The page you’re looking for may have moved, or the address may be mistyped. Let us
          guide you back to familiar ground.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <ArrowLink href="/" variant="solid">
            Return home
          </ArrowLink>
          <ArrowLink href="/projects" variant="outline">
            View projects
          </ArrowLink>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <EditorialImage
          image={images.studio.spiral}
          aspect="4/5"
          sizes="(min-width: 1024px) 40vw, 100vw"
          frame="mat"
          backdrop="right"
        />
      </div>
    </Container>
  );
}
