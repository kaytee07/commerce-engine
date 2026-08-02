import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/storefront/add-to-cart-button";
import { ProductMediaPlaceholder } from "@/components/storefront/product-media-placeholder";
import { getProduct } from "@/lib/storefront/backend";
import { formatMoney } from "@/lib/storefront/format";
import type { PublicProductDetail } from "@/lib/storefront/contracts";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  let product: PublicProductDetail | null;
  try {
    product = await getProduct(slug);
  } catch {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load this product right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const badge = !product.inStock
    ? "out-of-stock"
    : product.compareAtAmount
      ? "sale"
      : undefined;

  return (
    <div className="storefront-product-detail">
      <ProductMediaPlaceholder
        className="storefront-product-detail-media"
        badge={badge}
        image={product.primaryImage}
        fallbackSeed={product.id}
      />
      <div className="storefront-product-detail-body">
        <nav className="storefront-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {product.category ? (
            <Link href={`/categories/${product.category.slug}`}>
              {product.category.name}
            </Link>
          ) : (
            <span>{product.name}</span>
          )}
        </nav>
        <div className="storefront-detail-titlebar">
          <h1>{product.name}</h1>
          <p className="storefront-product-detail-price">
            <span className={product.compareAtAmount ? "is-sale" : undefined}>
              {formatMoney(product.priceAmount, product.currency)}
            </span>
            {product.compareAtAmount ? (
              <s className="storefront-product-card-compare">
                {formatMoney(product.compareAtAmount, product.currency)}
              </s>
            ) : null}
          </p>
        </div>
        {product.shortDescription ? (
          <p className="storefront-product-card-description">
            {product.shortDescription}
          </p>
        ) : null}
        <AddToCartButton productId={product.id} inStock={product.inStock} />
        {product.description ? (
          <>
            <hr className="storefront-product-detail-divider" />
            <p>{product.description}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
