import Link from "next/link";

import { ProductMediaPlaceholder } from "@/components/storefront/product-media-placeholder";
import { formatMoney } from "@/lib/storefront/format";
import type { PublicProductSummary } from "@/lib/storefront/contracts";

export function ProductCard({ product }: { product: PublicProductSummary }) {
  const badge = !product.inStock
    ? "out-of-stock"
    : product.compareAtAmount
      ? "sale"
      : undefined;

  return (
    <Link
      className="storefront-product-card"
      href={`/products/${product.slug}`}
    >
      <ProductMediaPlaceholder
        className="storefront-product-card-media"
        badge={badge}
        image={product.primaryImage}
        fallbackSeed={product.id}
      />
      <div className="storefront-product-card-body">
        <h3>{product.name}</h3>
        <p className="storefront-product-card-price">
          <span className={product.compareAtAmount ? "is-sale" : undefined}>
            {formatMoney(product.priceAmount, product.currency)}
          </span>
          {product.compareAtAmount ? (
            <s className="storefront-product-card-compare">
              {formatMoney(product.compareAtAmount, product.currency)}
            </s>
          ) : null}
        </p>
        {product.shortDescription ? (
          <p className="storefront-product-card-description">
            {product.shortDescription}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
