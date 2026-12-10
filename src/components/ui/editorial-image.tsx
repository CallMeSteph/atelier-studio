import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

export type ImageFrame = "hairline" | "mat" | "lift" | "none";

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
  /**
   * How the photograph sits on the page:
   * - `hairline` (default): a fine inner contour so pale skies and walls never
   *   bleed into the ivory background.
   * - `mat`: a passe-partout — the photograph is mounted inside a tinted mat.
   * - `lift`: hairline plus a soft, layered shadow.
   * - `none`: bare image (full-bleed heroes).
   */
  frame?: ImageFrame;
  /**
   * A tinted plane offset behind the photograph, giving depth and an
   * asymmetric, collage-like composition. Hidden on small screens, where the
   * offset would only steal width.
   */
  backdrop?: "left" | "right";
  /** Backdrop tone: `sand` on canvas sections, `canvas` on surface sections. */
  backdropTone?: "sand" | "canvas" | "surface";
  /** Mat colour for `frame="mat"`: use `canvas` on surface-toned sections. */
  matTone?: "surface" | "canvas";
  /** Intentional crop: CSS object-position, e.g. "center 30%". */
  focus?: string;
  quality?: 75 | 82;
};

const backdropTones = {
  sand: "bg-sand/70",
  canvas: "bg-canvas",
  surface: "bg-surface",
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
  matTone = "surface",
  focus,
  quality,
}: EditorialImageProps) {
  const ratio = aspect ?? `${image.src.width}/${image.src.height}`;

  const photo = (
    <div
      className={cn(
        "relative overflow-hidden bg-sand",
        aspectClassName,
        frame === "lift" && "shadow-plate",
        frame !== "mat" && !backdrop && className,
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
          className="pointer-events-none absolute inset-0 ring-1 ring-ink/10 ring-inset"
        />
      )}
    </div>
  );

  const mounted =
    frame === "mat" ? (
      <div
        className={cn(
          "border border-line/80 p-2.5 sm:p-4 lg:p-5",
          matTone === "canvas" ? "bg-canvas" : "bg-surface",
          !backdrop && className,
        )}
      >
        {photo}
      </div>
    ) : (
      photo
    );

  if (!backdrop) return mounted;

  return (
    <div className={cn("relative isolate", className)}>
      <span
        aria-hidden
        className={cn(
          "absolute -z-10 hidden md:block",
          backdropTones[backdropTone],
          backdrop === "left"
            ? "top-[14%] -bottom-8 -left-8 w-[62%] lg:-bottom-12 lg:-left-12"
            : "top-[14%] -right-8 -bottom-8 w-[62%] lg:-right-12 lg:-bottom-12",
        )}
      />
      {mounted}
    </div>
  );
}
