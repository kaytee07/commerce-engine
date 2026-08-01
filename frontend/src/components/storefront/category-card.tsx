import Link from "next/link";

import { BrandCarousel } from "@/components/storefront/brand-carousel";
import type { PublicCategory } from "@/lib/storefront/contracts";

export function CategoryCard({ category }: { category: PublicCategory }) {
  return (
    <Link
      className="storefront-category-card"
      href={`/categories/${category.slug}`}
    >
      <div className="storefront-category-card-media" aria-hidden="true">
        <BrandCarousel />
      </div>
      <h3>{category.name}</h3>
      {category.description ? <p>{category.description}</p> : null}
      <span className="storefront-category-card-count">
        {category.productCount === 1
          ? "1 product"
          : `${category.productCount} products`}
      </span>
    </Link>
  );
}
