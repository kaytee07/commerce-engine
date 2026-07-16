import Link from "next/link";

export function StorefrontFooter() {
  return (
    <footer className="storefront-footer">
      <div className="storefront-footer-cols">
        <div className="storefront-footer-brand">
          <Link className="storefront-footer-wordmark" href="/">
            P10Shop
          </Link>
          <p>
            Everyday goods, thoughtfully sourced. Browse the catalog and check
            out in minutes.
          </p>
        </div>
        <div>
          <h3>Shop</h3>
          <nav className="storefront-footer-nav" aria-label="Shop">
            <Link href="/categories">All categories</Link>
            <Link href="/cart">Cart</Link>
          </nav>
        </div>
        <div>
          <h3>Assistance</h3>
          <nav className="storefront-footer-nav" aria-label="Assistance">
            <Link href="/orders/lookup">Find an order</Link>
          </nav>
        </div>
      </div>
      <div className="storefront-footer-legal">
        <p>&copy; {new Date().getFullYear()} P10Shop.</p>
      </div>
    </footer>
  );
}
