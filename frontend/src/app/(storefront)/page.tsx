import Link from "next/link";

import { CategoryCard } from "@/components/storefront/category-card";
import { ProductCard } from "@/components/storefront/product-card";
import { ProductMediaPlaceholder } from "@/components/storefront/product-media-placeholder";
import { getCategories, getFeaturedProducts } from "@/lib/storefront/backend";
import type {
  PublicCategory,
  PublicProductSummary,
} from "@/lib/storefront/contracts";

export default async function HomePage() {
  let categories: PublicCategory[] = [];
  let featuredProducts: PublicProductSummary[] = [];
  let loadError = false;

  try {
    [categories, featuredProducts] = await Promise.all([
      getCategories(),
      getFeaturedProducts(),
    ]);
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load the storefront right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  return (
    <div className="storefront-home">
      <section className="storefront-hero">
        <ProductMediaPlaceholder
          className="storefront-hero-visual"
          priority
        />
        <div className="storefront-hero-content">
          <p className="storefront-eyebrow">P10 Caps</p>
          <h1>The finishing touch, made effortless</h1>
          <p className="storefront-hero-copy">
            Everyday caps, selected for every fit and every story.
          </p>
          <Link href="/categories" className="storefront-hero-link">
            Shop now
          </Link>
        </div>
      </section>

      <div className="storefront-container">
        <section className="storefront-section">
          <div className="storefront-section-heading">
            <h2>Shop by category</h2>
            <Link href="/categories">View all</Link>
          </div>
          {categories.length === 0 ? (
            <p className="storefront-state-inline">
              Categories are coming soon.
            </p>
          ) : (
            <div className="storefront-category-grid">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </section>

        <section className="storefront-section">
          <div className="storefront-section-heading">
            <h2>Featured products</h2>
          </div>
          {featuredProducts.length === 0 ? (
            <p className="storefront-state-inline">
              Featured products are coming soon.
            </p>
          ) : (
            <div className="storefront-product-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="storefront-editorial">
        <p className="storefront-eyebrow">Our promise</p>
        <blockquote>
          Fewer, better things — chosen with care, priced with honesty.
        </blockquote>
        <Link href="/categories" className="storefront-editorial-link">
          Browse the catalog
        </Link>
      </section>
    </div>
  );
}
