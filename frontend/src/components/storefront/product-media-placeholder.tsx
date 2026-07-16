export function ProductMediaPlaceholder({
  className,
  badge,
  image,
}: {
  className: string;
  badge?: "sale" | "out-of-stock";
  image?: { url: string; altText: string | null } | null;
}) {
  return (
    <div className={className} aria-hidden={image ? undefined : "true"}>
      {image ? (
        <img src={image.url} alt={image.altText || ""} />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path
            d="M12 3a1.4 1.4 0 1 1 1.4 1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 4.4V7" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M12 7 4.3 12.3a1.8 1.8 0 0 0 1 3.3h13.4a1.8 1.8 0 0 0 1-3.3L12 7Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6 18.6h12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {badge ? (
        <span className={`storefront-media-badge storefront-media-badge-${badge}`}>
          {badge === "sale" ? "Sale" : "Out of stock"}
        </span>
      ) : null}
    </div>
  );
}
