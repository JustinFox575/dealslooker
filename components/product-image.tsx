import Image from "next/image";

export function ProductImage({
  src,
  alt = "",
  sizes = "(max-width: 560px) 78vw, (max-width: 900px) 50vw, 220px",
  priority = false,
}: {
  src: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={/\.svg(\?|$)/i.test(src)}
      priority={priority}
      style={{ objectFit: "contain" }}
    />
  );
}
