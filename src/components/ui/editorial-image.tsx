import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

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
};

/**
 * Image frame used across the site: fixed aspect ratio, warm placeholder
 * tone, blur-up loading and an optional slow zoom on hover (driven by a
 * parent `group`).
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
}: EditorialImageProps) {
  const ratio = aspect ?? `${image.src.width}/${image.src.height}`;
  return (
    <div
      className={cn("relative overflow-hidden bg-sand", aspectClassName, className)}
      style={aspectClassName ? undefined : { aspectRatio: ratio }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        className={cn(
          "object-cover",
          zoomOnHover &&
            "transition-transform duration-[1400ms] ease-atelier group-hover:scale-[1.035]",
          imageClassName,
        )}
      />
    </div>
  );
}
