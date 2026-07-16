"use client";

import Link from "next/link";
import { useEffect, useRef, useState, use } from "react";

import { cancelOrder, getOrder } from "@/lib/checkout/client";
import type { Order } from "@/lib/checkout/contracts";
import { formatMoney } from "@/lib/storefront/format";

const POLL_ATTEMPTS = 5;
const POLL_INTERVAL_MS = 2000;

export default function OrderConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ cancelled?: string }>;
}) {
  const { orderId } = use(params);
  const { cancelled } = use(searchParams);
  const [order, setOrder] = useState<Order | null>(null);
  const [loadError, setLoadError] = useState(false);
  const attemptedCancel = useRef(false);

  useEffect(() => {
    let cancelledEffect = false;
    let attempts = 0;

    async function poll() {
      try {
        if (cancelled === "1" && !attemptedCancel.current) {
          attemptedCancel.current = true;
          await cancelOrder(orderId);
        }

        const result = await getOrder(orderId);
        if (cancelledEffect) return;
        setOrder(result);

        attempts += 1;
        if (result.status === "PENDING_PAYMENT" && attempts < POLL_ATTEMPTS) {
          setTimeout(poll, POLL_INTERVAL_MS);
        }
      } catch {
        if (!cancelledEffect) setLoadError(true);
      }
    }

    poll();
    return () => {
      cancelledEffect = true;
    };
  }, [orderId, cancelled]);

  if (loadError) {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load this order right now.</h1>
        <p>Please refresh the page in a moment.</p>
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

  if (order.status === "PAID") {
    return (
      <div className="storefront-page">
        <header className="storefront-page-heading">
          <p className="storefront-eyebrow">Thank you</p>
          <h1>Order confirmed</h1>
          <p>
            A confirmation for order <strong>{order.id}</strong> has been
            placed for {order.customerEmail}.
          </p>
        </header>
        <div className="storefront-cart">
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
      </div>
    );
  }

  if (order.status === "PENDING_PAYMENT") {
    return (
      <div className="storefront-state" role="status" aria-live="polite">
        <h1>Confirming your payment&hellip;</h1>
        <p>This should only take a moment.</p>
      </div>
    );
  }

  return (
    <div className="storefront-state">
      <h1>{order.status === "CANCELLED" ? "Payment cancelled" : "Payment failed"}</h1>
      <p>Your order was not completed. You can try again from your cart.</p>
      <Link className="storefront-retry-button" href="/categories">
        Continue shopping
      </Link>
    </div>
  );
}
