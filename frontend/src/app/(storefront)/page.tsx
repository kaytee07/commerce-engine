import Link from "next/link";
import Image from "next/image";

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
          <p className="storefront-eyebrow">The P10 edit · 2026</p>
          <h1>Top off the look.</h1>
          <p className="storefront-hero-copy">
            Curated caps for the days that call for something extra.
          </p>
          <Link href="/categories" className="storefront-hero-link">
            Shop the collection <span aria-hidden="true">↗</span>
          </Link>
          <p className="storefront-hero-note">New shapes. Familiar favorites.</p>
        </div>
      </section>

      <section className="storefront-value-rail" aria-label="Why shop P10 Caps">
        <p><span>01</span> Curated silhouettes</p>
        <p><span>02</span> Everyday color</p>
        <p><span>03</span> Easy checkout</p>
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

      <section className="storefront-campaign">
        <div className="storefront-campaign-image storefront-campaign-image-main">
          <Image
            src="/brand/caps-stacked.png"
            alt="Four caps arranged in navy, charcoal, olive, and tan"
            fill
            sizes="55vw"
          />
        </div>
        <div className="storefront-campaign-copy">
          <p className="storefront-eyebrow">Built for rotation</p>
          <h2>The one you reach for, every day.</h2>
          <p>
            Understated neutrals, confident details, and an easy fit—the right
            cap does more with less.
          </p>
          <Link href="/categories">
            Find your cap <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="storefront-campaign-image storefront-campaign-image-detail">
          <Image
            src="/brand/cap-black.jpg"
            alt="Black cap with tonal embroidery"
            fill
            sizes="24vw"
          />
        </div>
      </section>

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
