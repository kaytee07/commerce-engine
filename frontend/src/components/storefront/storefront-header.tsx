import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { CartCount } from "@/components/storefront/cart-count";
import { getCategories } from "@/lib/storefront/backend";
import type { PublicCategory } from "@/lib/storefront/contracts";

export async function StorefrontHeader() {
  let categories: PublicCategory[] = [];
  try {
    categories = await getCategories();
  } catch {
    // Header stays usable without the category subnav.
  }

  return (
    <>
      <p className="storefront-announcement">
        Caps for every fit and every story —{" "}
        <Link href="/categories">shop the catalog</Link>
      </p>
      <header className="storefront-header">
        <div className="storefront-header-main">
          <nav className="storefront-nav" aria-label="Primary">
            <Link href="/categories">Shop all</Link>
          </nav>
          <Link className="storefront-wordmark" href="/" aria-label="P10 Caps home">
            <BrandLogo priority />
          </Link>
          <nav className="storefront-header-actions" aria-label="Account">
            <Link href="/orders/lookup">Orders</Link>
            <Link className="storefront-cart-link" href="/cart">
              <CartCount />
            </Link>
          </nav>
        </div>
        {categories.length > 0 ? (
          <nav className="storefront-catnav" aria-label="Categories">
            {categories.slice(0, 8).map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
    </>
  );
}
