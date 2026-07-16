"use client";

import { useState } from "react";

import { lookupOrder } from "@/lib/checkout/client";
import type { Order } from "@/lib/checkout/contracts";
import { formatMoney } from "@/lib/storefront/format";

const STATUS_LABEL: Record<Order["status"], string> = {
  PENDING_PAYMENT: "Pending payment",
  PAID: "Paid",
  CANCELLED: "Cancelled",
  FAILED: "Failed",
};

export default function OrderLookupPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setOrder(null);

    const formData = new FormData(event.currentTarget);
    const orderId = String(formData.get("orderId") || "").trim();
    const email = String(formData.get("email") || "").trim();

    try {
      const result = await lookupOrder(orderId, email);
      setOrder(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not find that order.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="storefront-page">
      <header className="storefront-page-heading">
        <p className="storefront-eyebrow">Order lookup</p>
        <h1>Find your order</h1>
        <p>Enter your order id and the email you checked out with.</p>
      </header>

      <form
        className="storefront-checkout-form storefront-order-lookup-form"
        onSubmit={handleSubmit}
      >
        <label>
          Order id
          <input type="text" name="orderId" required />
        </label>
        <label>
          Email
          <input type="email" name="email" required />
        </label>

        {error ? <p className="storefront-add-to-cart-error">{error}</p> : null}

        <button
          className="storefront-add-to-cart"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Searching…" : "Find order"}
        </button>
      </form>

      {order ? (
        <div className="storefront-cart storefront-order-lookup-result">
          <p className="storefront-eyebrow">{STATUS_LABEL[order.status]}</p>
          <ul className="storefront-cart-items">
            {order.items.map((item) => (
              <li className="storefront-cart-item" key={item.id}>
                <div className="storefront-cart-item-info">
                  <span>{item.productName}</span>
                  <p>Qty {item.quantity}</p>
                </div>
                <p className="storefront-cart-item-subtotal">
                  {formatMoney(item.lineSubtotalAmount, item.currency)}
                </p>
              </li>
            ))}
          </ul>
          <div className="storefront-cart-summary">
            <span>Total</span>
            <strong>{formatMoney(order.totalAmount, order.currency)}</strong>
          </div>
        </div>
      ) : null}
    </div>
  );
}
