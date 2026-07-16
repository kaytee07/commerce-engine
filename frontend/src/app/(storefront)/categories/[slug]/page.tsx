import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/storefront/product-card";
import { getCategory, getProductsByCategory } from "@/lib/storefront/backend";
import type {
  PublicCategory,
  PublicProductSummary,
} from "@/lib/storefront/contracts";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  let category: PublicCategory | null;
  try {
    category = await getCategory(slug);
  } catch {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load this category right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  if (!category) {
    notFound();
  }

  let products: PublicProductSummary[];
  try {
    products = await getProductsByCategory(slug);
  } catch {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load these products right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  return (
    <div className="storefront-page">
      <nav className="storefront-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/categories">Categories</Link>
        <span aria-hidden="true">/</span>
        <span>{category.name}</span>
      </nav>
      <header className="storefront-page-heading">
        <h1>{category.name}</h1>
        {category.description ? <p>{category.description}</p> : null}
      </header>
      {products.length === 0 ? (
        <div className="storefront-state">
          <h2>No products yet</h2>
          <p>This category doesn&rsquo;t have any products available right now.</p>
        </div>
      ) : (
        <>
          <div className="storefront-toolbar">
            <span className="storefront-product-count">
              {products.length === 1
                ? "1 product"
                : `${products.length} products`}
            </span>
          </div>
          <div className="storefront-product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
