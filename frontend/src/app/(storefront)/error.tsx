"use client";

export default function StorefrontError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div className="storefront-state storefront-state-error">
      <h1>Something went wrong.</h1>
      <p>Please try again.</p>
      <button
        className="storefront-retry-button"
        type="button"
        onClick={() => unstable_retry()}
      >
        Try again
      </button>
    </div>
  );
}
