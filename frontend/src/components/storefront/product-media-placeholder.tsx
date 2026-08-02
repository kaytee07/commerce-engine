import { BrandCarousel } from "@/components/storefront/brand-carousel";

export function ProductMediaPlaceholder({
  className,
  badge,
  image,
  priority = false,
  fallbackSeed = "",
}: {
  className: string;
  badge?: "sale" | "out-of-stock";
  image?: { url: string; altText: string | null } | null;
  priority?: boolean;
  fallbackSeed?: string;
}) {
  const startIndex = Array.from(fallbackSeed).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );

  return (
    <div className={className} aria-hidden={image ? undefined : "true"}>
      {image ? (
        <img src={image.url} alt={image.altText || ""} />
      ) : (
        <BrandCarousel priority={priority} startIndex={startIndex} />
      )}
      {badge ? (
        <span className={`storefront-media-badge storefront-media-badge-${badge}`}>
          {badge === "sale" ? "Sale" : "Out of stock"}
        </span>
      ) : null}
    </div>
  );
}
