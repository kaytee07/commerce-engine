import { z } from "zod";

import { ProductStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

const MAX_QUANTITY = 999;

const quantitySchema = z
  .number()
  .int("Quantity must be a whole number.")
  .min(1, "Quantity must be at least 1.")
  .max(MAX_QUANTITY, "Quantity is too large.");

export const addCartItemSchema = z
  .object({
    productId: z.string().min(1, "productId is required."),
    quantity: quantitySchema.optional().default(1),
  })
  .strict();

export const updateCartItemSchema = z
  .object({
    quantity: quantitySchema,
  })
  .strict();

const cartWithItemsInclude = {
  items: {
    include: {
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          priceAmount: true,
          currency: true,
          status: true,
        },
      },
    },
    orderBy: { createdAt: "asc" as const },
  },
} as const;

type CartWithItems = NonNullable<
  Awaited<ReturnType<typeof findCartByTokenHash>>
>;

function toCartDto(cart: CartWithItems | null) {
  const items = (cart?.items ?? []).map((item) => ({
    id: item.id,
    product: {
      id: item.product.id,
      name: item.product.name,
      slug: item.product.slug,
      priceAmount: item.product.priceAmount,
      currency: item.product.currency,
    },
    quantity: item.quantity,
    lineSubtotalAmount: item.product.priceAmount * item.quantity,
  }));

  return {
    items,
    subtotalAmount: items.reduce(
      (sum, item) => sum + item.lineSubtotalAmount,
      0,
    ),
    currency: items[0]?.product.currency ?? null,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

function findCartByTokenHash(tokenHash: string) {
  return prisma.cart.findUnique({
    where: { tokenHash },
    include: cartWithItemsInclude,
  });
}

export async function getCartDtoByTokenHash(tokenHash: string | null) {
  if (!tokenHash) {
    return toCartDto(null);
  }

  const cart = await findCartByTokenHash(tokenHash);
  return toCartDto(cart);
}

export class InvalidProductError extends Error {}
export class CartItemNotFoundError extends Error {}

async function assertActiveProduct(productId: string) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true, status: true },
  });

  if (!product || product.status !== ProductStatus.ACTIVE) {
    throw new InvalidProductError("Product not found or unavailable.");
  }
}

async function getOrCreateCartByTokenHash(
  tokenHash: string,
  create: boolean,
) {
  const existing = await prisma.cart.findUnique({ where: { tokenHash } });
  if (existing) {
    return existing;
  }

  if (!create) {
    throw new CartItemNotFoundError("Cart not found.");
  }

  return prisma.cart.create({ data: { tokenHash } });
}

export async function addCartItem(
  tokenHash: string,
  input: { productId: string; quantity: number },
) {
  await assertActiveProduct(input.productId);

  const cart = await getOrCreateCartByTokenHash(tokenHash, true);

  await prisma.cartItem.upsert({
    where: {
      cartId_productId: { cartId: cart.id, productId: input.productId },
    },
    create: {
      cartId: cart.id,
      productId: input.productId,
      quantity: Math.min(input.quantity, MAX_QUANTITY),
    },
    update: {
      quantity: {
        increment: input.quantity,
      },
    },
  });

  const updated = await findCartByTokenHash(tokenHash);
  return toCartDto(updated);
}

export async function updateCartItemQuantity(
  tokenHash: string,
  itemId: string,
  quantity: number,
) {
  const cart = await getOrCreateCartByTokenHash(tokenHash, false);

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cartId: cart.id },
  });

  if (!item) {
    throw new CartItemNotFoundError("Cart item not found.");
  }

  await prisma.cartItem.update({
    where: { id: itemId },
    data: { quantity },
  });

  const updated = await findCartByTokenHash(tokenHash);
  return toCartDto(updated);
}

export async function removeCartItem(tokenHash: string, itemId: string) {
  const cart = await getOrCreateCartByTokenHash(tokenHash, false);

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cartId: cart.id },
  });

  if (!item) {
    throw new CartItemNotFoundError("Cart item not found.");
  }

  await prisma.cartItem.delete({ where: { id: itemId } });

  const updated = await findCartByTokenHash(tokenHash);
  return toCartDto(updated);
}
