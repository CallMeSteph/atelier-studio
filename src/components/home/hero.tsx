import Image from "next/image";
import { ArrowDown } from "lucide-react";

import { ArrowLink } from "@/components/ui/arrow-link";
import { images } from "@/content/images";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-canvas"
    >
      <div className="absolute inset-0 -z-10 animate-hero-zoom">
        <Image
          src={images.homeHero.src}
          alt={images.homeHero.alt}
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Legibility scrim: a flat tint plus a soft fade behind the text. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/30" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-ink/75 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1600px] px-5 pt-36 pb-10 sm:px-8 lg:px-12 lg:pb-14">
        <ul className="eyebrow flex animate-fade-up flex-wrap gap-x-2.5 gap-y-1 tracking-[0.2em] text-canvas/80 sm:gap-x-3 sm:tracking-[0.28em]">
          {["Architecture", "Interiors", "Renovation"].map((item, index) => (
            <li key={item} className="flex items-center gap-2.5 sm:gap-3">
              {index > 0 && <span aria-hidden>·</span>}
              {item}
            </li>
          ))}
        </ul>
        <h1
          id="hero-title"
          className="text-display-xl mt-6 max-w-[12ch] animate-fade-up font-serif font-light"
          style={{ animationDelay: "120ms" }}
        >
          Spaces shaped by light, material <em className="font-light">&amp;</em> time.
        </h1>

        <div
          className="mt-12 grid animate-fade-up gap-8 border-t border-canvas/25 pt-8 md:grid-cols-12 md:items-end"
          style={{ animationDelay: "260ms" }}
        >
          <p className="max-w-md leading-relaxed text-canvas/85 md:col-span-6 lg:col-span-5">
            ATELIER is an architecture and interior design studio creating calm, enduring
            houses, workplaces and hospitality spaces — designed from the site up and detailed
            by hand.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end lg:col-span-7">
            <ArrowLink href="/projects" variant="light">
              View projects
            </ArrowLink>
            <a
              href="#introduction"
              className="eyebrow hidden items-center gap-3 px-2 py-4 text-canvas/75 transition-colors hover:text-canvas md:inline-flex"
            >
              Scroll
              <ArrowDown aria-hidden strokeWidth={1.25} className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
