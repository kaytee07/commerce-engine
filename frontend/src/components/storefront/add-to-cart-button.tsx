"use client";

import { useState } from "react";

import { addToCart, dispatchCartUpdated } from "@/lib/cart/client";

export function AddToCartButton({
  productId,
  inStock,
}: {
  productId: string;
  inStock: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "pending" | "added" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleClick() {
    setStatus("pending");
    setErrorMessage(null);

    try {
      const cart = await addToCart(productId, 1);
      dispatchCartUpdated(cart);
      setStatus("added");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Could not add to cart.",
      );
    }
  }

  if (!inStock) {
    return (
      <button className="storefront-add-to-cart" type="button" disabled>
        Out of stock
      </button>
    );
  }

  return (
    <div className="storefront-add-to-cart-wrap">
      <button
        className="storefront-add-to-cart"
        type="button"
        onClick={handleClick}
        disabled={status === "pending"}
      >
        {status === "pending"
          ? "Adding…"
          : status === "added"
            ? "Added to cart"
            : "Add to cart"}
      </button>
      {status === "error" ? (
        <p className="storefront-add-to-cart-error">{errorMessage}</p>
      ) : null}
    </div>
  );
}
