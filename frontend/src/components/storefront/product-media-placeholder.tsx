import { BrandCarousel } from "@/components/storefront/brand-carousel";

export function ProductMediaPlaceholder({
  className,
  badge,
  image,
  priority = false,
}: {
  className: string;
  badge?: "sale" | "out-of-stock";
  image?: { url: string; altText: string | null } | null;
  priority?: boolean;
}) {
  return (
    <div className={className} aria-hidden={image ? undefined : "true"}>
      {image ? (
        <img src={image.url} alt={image.altText || ""} />
      ) : (
        <BrandCarousel priority={priority} />
      )}
      {badge ? (
        <span className={`storefront-media-badge storefront-media-badge-${badge}`}>
          {badge === "sale" ? "Sale" : "Out of stock"}
        </span>
      ) : null}
    </div>
  );
}
