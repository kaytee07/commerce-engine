"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  dispatchCartUpdated,
  fetchCart,
  removeCartItem,
  updateCartItemQuantity,
} from "@/lib/cart/client";
import type { Cart } from "@/lib/cart/contracts";
import { formatMoney } from "@/lib/storefront/format";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [pendingItemId, setPendingItemId] = useState<string | null>(null);
  const [itemError, setItemError] = useState<string | null>(null);

  useEffect(() => {
    fetchCart()
      .then(setCart)
      .catch(() => setLoadError(true));
  }, []);

  async function handleQuantityChange(itemId: string, quantity: number) {
    setPendingItemId(itemId);
    setItemError(null);
    try {
      const updated = await updateCartItemQuantity(itemId, quantity);
      setCart(updated);
      dispatchCartUpdated(updated);
    } catch (error) {
      setItemError(
        error instanceof Error ? error.message : "Could not update item.",
      );
    } finally {
      setPendingItemId(null);
    }
  }

  async function handleRemove(itemId: string) {
    setPendingItemId(itemId);
    setItemError(null);
    try {
      const updated = await removeCartItem(itemId);
      setCart(updated);
      dispatchCartUpdated(updated);
    } catch (error) {
      setItemError(
        error instanceof Error ? error.message : "Could not remove item.",
      );
    } finally {
      setPendingItemId(null);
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

  return (
    <div className="storefront-page">
      <header className="storefront-page-heading">
        <p className="storefront-eyebrow">Your order</p>
        <h1>Cart</h1>
      </header>

      {cart.items.length === 0 ? (
        <div className="storefront-state">
          <h2>Your cart is empty</h2>
          <p>Browse the catalog and add something you like.</p>
          <Link className="storefront-retry-button" href="/categories">
            Browse categories
          </Link>
        </div>
      ) : (
        <div className="storefront-cart">
          <ul className="storefront-cart-items">
            {cart.items.map((item) => (
              <li className="storefront-cart-item" key={item.id}>
                <div className="storefront-cart-item-info">
                  <Link href={`/products/${item.product.slug}`}>
                    {item.product.name}
                  </Link>
                  <p>
                    {formatMoney(item.product.priceAmount, item.product.currency)}{" "}
                    each
                  </p>
                </div>
                <div className="storefront-cart-item-controls">
                  <label>
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={999}
                      value={item.quantity}
                      disabled={pendingItemId === item.id}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        if (Number.isInteger(value) && value >= 1) {
                          handleQuantityChange(item.id, value);
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="storefront-cart-remove"
                    disabled={pendingItemId === item.id}
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
                <p className="storefront-cart-item-subtotal">
                  {formatMoney(item.lineSubtotalAmount, item.product.currency)}
                </p>
              </li>
            ))}
          </ul>

          {itemError ? (
            <p className="storefront-add-to-cart-error">{itemError}</p>
          ) : null}

          <div className="storefront-cart-summary">
            <span>Subtotal</span>
            <strong>
              {formatMoney(cart.subtotalAmount, cart.currency ?? "GHS")}
            </strong>
          </div>

          <Link className="storefront-add-to-cart" href="/checkout">
            Checkout
          </Link>
        </div>
      )}
    </div>
  );
}
