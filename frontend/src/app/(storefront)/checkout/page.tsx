"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { fetchCart } from "@/lib/cart/client";
import type { Cart } from "@/lib/cart/contracts";
import { submitCheckout } from "@/lib/checkout/client";
import { formatMoney } from "@/lib/storefront/format";

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    fetchCart()
      .then(setCart)
      .catch(() => setLoadError(true));
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const formData = new FormData(event.currentTarget);
    const input = {
      customerEmail: String(formData.get("customerEmail") || ""),
      customerPhone:
        String(formData.get("customerPhone") || "") || undefined,
      shippingName: String(formData.get("shippingName") || ""),
      shippingLine1: String(formData.get("shippingLine1") || ""),
      shippingLine2:
        String(formData.get("shippingLine2") || "") || undefined,
      shippingCity: String(formData.get("shippingCity") || ""),
      shippingRegion:
        String(formData.get("shippingRegion") || "") || undefined,
      shippingPostalCode:
        String(formData.get("shippingPostalCode") || "") || undefined,
    };

    try {
      const result = await submitCheckout(input);
      window.location.href = result.checkoutUrl;
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Checkout failed.",
      );
      setSubmitting(false);
    }
  }

  if (loadError) {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load your cart right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  if (!cart) {
    return (
      <div className="storefront-state" role="status" aria-live="polite">
        <p>Loading&hellip;</p>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="storefront-state">
        <h1>Your cart is empty</h1>
        <p>Add something to your cart before checking out.</p>
        <Link className="storefront-retry-button" href="/categories">
          Browse categories
        </Link>
      </div>
    );
  }

  return (
    <div className="storefront-page">
      <header className="storefront-page-heading">
        <p className="storefront-eyebrow">Checkout</p>
        <h1>Contact and shipping details</h1>
      </header>

      <div className="storefront-checkout-layout">
        <form className="storefront-checkout-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" name="customerEmail" required />
          </label>
          <label>
            Phone (optional)
            <input type="tel" name="customerPhone" />
          </label>
          <label>
            Full name
            <input type="text" name="shippingName" required />
          </label>
          <label>
            Address
            <input type="text" name="shippingLine1" required />
          </label>
          <label>
            Address line 2 (optional)
            <input type="text" name="shippingLine2" />
          </label>
          <label>
            City
            <input type="text" name="shippingCity" required />
          </label>
          <label>
            Region (optional)
            <input type="text" name="shippingRegion" />
          </label>
          <label>
            Postal code (optional)
            <input type="text" name="shippingPostalCode" />
          </label>

          {submitError ? (
            <p className="storefront-add-to-cart-error">{submitError}</p>
          ) : null}

          <button
            className="storefront-add-to-cart"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Redirecting to payment…" : "Continue to payment"}
          </button>
        </form>

        <aside className="storefront-checkout-summary">
          <h2>Order summary</h2>
          <ul>
            {cart.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span>
                  {formatMoney(
                    item.lineSubtotalAmount,
                    item.product.currency,
                  )}
                </span>
              </li>
            ))}
          </ul>
          <div className="storefront-cart-summary">
            <span>Total</span>
            <strong>
              {formatMoney(cart.subtotalAmount, cart.currency ?? "GHS")}
            </strong>
          </div>
        </aside>
      </div>
    </div>
  );
}
