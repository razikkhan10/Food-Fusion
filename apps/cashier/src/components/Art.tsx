// Shapes imported image artwork for reuse without copying asset imports.
import type { StaticImageData } from "next/image";
export function Art({
  image,
  className = "",
  alt = "",
}: {
  image: StaticImageData | string;
  className?: string;
  alt?: string;
}) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={!alt}
      className={"block bg-center bg-no-repeat " + className}
      style={{
        backgroundImage: "url(" + (typeof image === "string" ? image : image.src) + ")",
      }}
    />
  );
}
