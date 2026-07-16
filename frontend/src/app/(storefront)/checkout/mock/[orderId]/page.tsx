"use client";

import { useEffect, useState, use } from "react";

import {
  cancelOrder,
  completeMockPayment,
  getOrder,
} from "@/lib/checkout/client";
import type { Order } from "@/lib/checkout/contracts";
import { formatMoney } from "@/lib/storefront/format";

export default function MockCheckoutPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getOrder(orderId)
      .then(setOrder)
      .catch(() => setLoadError(true));
  }, [orderId]);

  async function handlePay() {
    setPending(true);
    await completeMockPayment(orderId);
    window.location.href = `/checkout/confirmation/${orderId}`;
  }

  async function handleCancel() {
    setPending(true);
    await cancelOrder(orderId);
    window.location.href = `/checkout/confirmation/${orderId}?cancelled=1`;
  }

  if (loadError) {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load this order right now.</h1>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="storefront-state" role="status" aria-live="polite">
        <p>Loading&hellip;</p>
      </div>
    );
  }

  return (
    <div className="storefront-state storefront-mock-checkout">
      <p className="storefront-eyebrow">Simulated Hubtel checkout</p>
      <h1>Pay {formatMoney(order.totalAmount, order.currency)}</h1>
      <p>
        This is a local stand-in for the real Hubtel Online Checkout page,
        shown because no Hubtel credentials are configured.
      </p>
      <div className="storefront-mock-checkout-actions">
        <button
          className="storefront-add-to-cart"
          type="button"
          disabled={pending}
          onClick={handlePay}
        >
          Pay now
        </button>
        <button
          className="storefront-cart-remove"
          type="button"
          disabled={pending}
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
