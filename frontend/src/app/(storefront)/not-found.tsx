import Link from "next/link";

export default function StorefrontNotFound() {
  return (
    <div className="storefront-state">
      <h1>Page not found</h1>
      <p>We couldn&rsquo;t find what you were looking for.</p>
      <Link className="storefront-retry-button" href="/">
        Back to home
      </Link>
    </div>
  );
}
