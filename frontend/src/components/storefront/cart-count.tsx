"use client";

import { useEffect, useState } from "react";

import { CART_UPDATED_EVENT, fetchCart } from "@/lib/cart/client";
import type { Cart } from "@/lib/cart/contracts";

export function CartCount() {
  const [itemCount, setItemCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchCart()
      .then((cart) => {
        if (!cancelled) {
          setItemCount(cart.itemCount);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setItemCount(0);
        }
      });

    function handleCartUpdated(event: Event) {
      const cart = (event as CustomEvent<Cart>).detail;
      setItemCount(cart.itemCount);
    }

    window.addEventListener(CART_UPDATED_EVENT, handleCartUpdated);
    return () => {
      cancelled = true;
      window.removeEventListener(CART_UPDATED_EVENT, handleCartUpdated);
    };
  }, []);

  return (
    <span aria-live="polite">Cart{itemCount ? ` (${itemCount})` : ""}</span>
  );
}
