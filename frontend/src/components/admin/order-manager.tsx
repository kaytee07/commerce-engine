"use client";

import { useState } from "react";

import type {
  ApiResponse,
  FulfillmentStatus,
  OrderDetail,
  OrderStatus,
  OrderSummary,
} from "@/lib/admin/contracts";

const STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING_PAYMENT: "Pending payment",
  PAID: "Paid",
  CANCELLED: "Cancelled",
  FAILED: "Failed",
};

const FULFILLMENT_LABEL: Record<FulfillmentStatus, string> = {
  UNFULFILLED: "Unfulfilled",
  FULFILLED: "Fulfilled",
};

function formatMoney(amountMinorUnits: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amountMinorUnits / 100);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

async function orderRequest<T>(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success ? "The request failed." : result.error.message,
    );
  }

  return result.data;
}

export function OrderManager({
  initialOrders,
}: {
  initialOrders: OrderSummary[];
}) {
  const [orders, setOrders] = useState(initialOrders);
  const [selected, setSelected] = useState<OrderDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function replaceOrderSummary(detail: OrderDetail) {
    setOrders((current) =>
      current.map((order) =>
        order.id === detail.id
          ? {
              ...order,
              status: detail.status,
              fulfillmentStatus: detail.fulfillmentStatus,
            }
          : order,
      ),
    );
  }

  async function openOrder(orderId: string) {
    setError("");
    setLoadingDetail(true);
    try {
      const detail = await orderRequest<OrderDetail>(
        `/api/admin/orders/${orderId}`,
      );
      setSelected(detail);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load order.");
    } finally {
      setLoadingDetail(false);
    }
  }

  async function toggleFulfillment() {
    if (!selected) return;
    const next: FulfillmentStatus =
      selected.fulfillmentStatus === "FULFILLED" ? "UNFULFILLED" : "FULFILLED";

    setPending(true);
    setError("");
    try {
      const updated = await orderRequest<OrderDetail>(
        `/api/admin/orders/${selected.id}`,
        {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ fulfillmentStatus: next }),
        },
      );
      setSelected(updated);
      replaceOrderSummary(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update order.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="admin-catalog-page">
        <header className="admin-catalog-heading">
          <div>
            <p className="admin-eyebrow">Fulfillment</p>
            <h1>Orders</h1>
            <p>Review paid orders and mark them fulfilled.</p>
          </div>
        </header>

        <section className="admin-order-list">
          <div className="admin-order-list-heading">
            <span>Customer</span>
            <span>Total</span>
            <span>Payment</span>
            <span>Fulfillment</span>
            <span>Placed</span>
          </div>

          {orders.length === 0 ? (
            <div className="admin-category-empty">
              <span className="admin-wordmark-mark" aria-hidden="true">
                O
              </span>
              <h2>No orders yet.</h2>
              <p>Orders will appear here once a customer checks out.</p>
            </div>
          ) : (
            orders.map((order) => (
              <button
                className="admin-order-row"
                key={order.id}
                type="button"
                onClick={() => openOrder(order.id)}
              >
                <span data-label="Customer">{order.customerEmail}</span>
                <span data-label="Total">
                  {formatMoney(order.totalAmount, order.currency)}
                </span>
                <span
                  className={`admin-category-status ${
                    order.status === "PAID" ? "is-active" : ""
                  }`}
                  data-label="Payment"
                >
                  <i />
                  {STATUS_LABEL[order.status]}
                </span>
                <span data-label="Fulfillment">
                  {FULFILLMENT_LABEL[order.fulfillmentStatus]}
                </span>
                <span data-label="Placed">{formatDate(order.createdAt)}</span>
              </button>
            ))
          )}
        </section>
      </div>

      {(selected || loadingDetail) && (
        <div
          className="admin-editor-backdrop"
          onClick={() => !pending && setSelected(null)}
        >
          <aside
            className="admin-category-editor"
            onClick={(event) => event.stopPropagation()}
          >
            <header>
              <div>
                <p className="admin-eyebrow">Order</p>
                <h2>{selected ? selected.id : "Loading…"}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ×
              </button>
            </header>

            {selected ? (
              <div className="admin-order-detail">
                <p>
                  <strong>{selected.customerEmail}</strong>
                  {selected.customerPhone ? ` · ${selected.customerPhone}` : ""}
                </p>
                <p>
                  {selected.shippingName}
                  <br />
                  {selected.shippingLine1}
                  {selected.shippingLine2 ? `, ${selected.shippingLine2}` : ""}
                  <br />
                  {selected.shippingCity}
                  {selected.shippingRegion ? `, ${selected.shippingRegion}` : ""}
                  {selected.shippingPostalCode
                    ? ` ${selected.shippingPostalCode}`
                    : ""}
                </p>

                <ul className="admin-order-items">
                  {selected.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.productName} × {item.quantity}
                      </span>
                      <span>
                        {formatMoney(item.lineSubtotalAmount, item.currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="admin-order-total">
                  Total: {formatMoney(selected.totalAmount, selected.currency)}
                </p>

                {error ? (
                  <div className="admin-editor-error" role="alert">
                    {error}
                  </div>
                ) : null}

                <div className="admin-editor-actions">
                  <button
                    className="admin-primary-button"
                    type="button"
                    disabled={pending || selected.status !== "PAID"}
                    onClick={toggleFulfillment}
                  >
                    {selected.fulfillmentStatus === "FULFILLED"
                      ? "Mark unfulfilled"
                      : "Mark fulfilled"}
                  </button>
                </div>
                {selected.status !== "PAID" ? (
                  <p className="admin-order-hint">
                    Only paid orders can be marked fulfilled.
                  </p>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      )}
    </>
  );
}
