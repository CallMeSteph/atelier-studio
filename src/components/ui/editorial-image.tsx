import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

/**
 * Editorial frame treatments — one system, chosen per context:
 *
 * - `lift`     Lead photographs. A crisp edge and a soft, warm, layered
 *              shadow: the plate sits just above the page.
 * - `mat`      Lead photographs, alternating with `lift`. A passe-partout:
 *              the photograph is mounted on a paper mat with a fine border,
 *              a weighted bottom margin and a shallow shadow, like a print.
 * - `outline`  Secondary photographs. Fine contour plus a hairline frame
 *              offset behind the image, like a registration line on a drawing.
 * - `hairline` Fine contour only — for small thumbnails where any more
 *              would be noise.
 * - `none`     Bare image, reserved for full-bleed compositions.
 */
export type ImageFrame = "lift" | "mat" | "outline" | "hairline" | "none";

type EditorialImageProps = {
  image: ImageAsset;
  /** Responsive `sizes` hint — always pass a realistic value. */
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Fixed aspect ratio (e.g. "4/5"). Defaults to the image's own ratio. */
  aspect?: string;
  /** Responsive aspect classes (e.g. "aspect-[4/3] md:aspect-[16/8]"); overrides `aspect`. */
  aspectClassName?: string;
  zoomOnHover?: boolean;
  frame?: ImageFrame;
  /**
   * A tinted plane offset behind the photograph (or its mat), giving depth
   * and an asymmetric, collage-like composition. Scales with the viewport and
   * always stays within the page gutter, so it never causes overflow.
   */
  backdrop?: "left" | "right";
  /** Backdrop tone: `sand` on canvas sections, `canvas` on surface sections. */
  backdropTone?: "sand" | "canvas" | "surface";
  /** Mat colour for `frame="mat"`. `paper` reads on canvas, surface and ink. */
  matTone?: "paper" | "canvas" | "surface";
  /** Intentional crop: CSS object-position, e.g. "center 30%". */
  focus?: string;
  quality?: 75 | 82;
};

const backdropTones = {
  sand: "bg-sand/80",
  canvas: "bg-canvas",
  surface: "bg-surface",
} as const;

const matTones = {
  paper: "bg-paper",
  canvas: "bg-canvas",
  surface: "bg-surface",
} as const;

/**
 * Backdrop plane geometry. The horizontal offset never exceeds the
 * container gutter at each breakpoint (20px → 32px → 48px).
 */
const backdropSides = {
  left: "-left-4 sm:-left-6 md:-left-8 lg:-left-12",
  right: "-right-4 sm:-right-6 md:-right-8 lg:-right-12",
} as const;

/**
 * Image frame used across the site: fixed aspect ratio, warm placeholder
 * tone, blur-up loading, an editorial frame treatment and an optional slow
 * zoom on hover (driven by a parent `group`).
 */
export function EditorialImage({
  image,
  sizes,
  className,
  imageClassName,
  priority,
  aspect,
  aspectClassName,
  zoomOnHover,
  frame = "hairline",
  backdrop,
  backdropTone = "sand",
  matTone = "paper",
  focus,
  quality,
}: EditorialImageProps) {
  const ratio = aspect ?? `${image.src.width}/${image.src.height}`;
  const wrapped = frame === "outline" || Boolean(backdrop);

  const photo = (
    <div
      className={cn(
        "relative overflow-hidden bg-sand",
        aspectClassName,
        frame === "lift" && "shadow-plate",
        frame !== "mat" && !wrapped && className,
      )}
      style={aspectClassName ? undefined : { aspectRatio: ratio }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        quality={quality}
        style={focus ? { objectPosition: focus } : undefined}
        className={cn(
          "object-cover",
          zoomOnHover &&
            "transition-transform duration-[1400ms] ease-atelier group-hover:scale-[1.035]",
          imageClassName,
        )}
      />
      {frame !== "none" && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 ring-1 ring-inset",
            frame === "lift" ? "ring-ink/15" : "ring-ink/10",
          )}
        />
      )}
    </div>
  );

  const mounted =
    frame === "mat" ? (
      <div
        className={cn(
          // Balanced passe-partout: proportional margins, weighted bottom.
          "relative p-[clamp(0.75rem,4.5%,1.75rem)] pb-[clamp(1.25rem,8%,3rem)]",
          "shadow-mat ring-1 ring-ink/10",
          matTones[matTone],
          !wrapped && className,
        )}
      >
        {photo}
      </div>
    ) : (
      photo
    );

  if (!wrapped) return mounted;

  return (
    <div className={cn("relative isolate", className)}>
      {backdrop && (
        <span
          aria-hidden
          className={cn(
            "absolute top-[18%] -bottom-6 -z-10 w-[66%] sm:-bottom-7 md:-bottom-8 md:w-[62%] lg:-bottom-12",
            backdropTones[backdropTone],
            backdropSides[backdrop],
          )}
        />
      )}
      {frame === "outline" && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 translate-x-2 translate-y-2 border border-current opacity-25 sm:translate-x-3 sm:translate-y-3"
        />
      )}
      {mounted}
    </div>
  );
}
