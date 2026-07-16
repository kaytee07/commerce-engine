import { randomBytes } from "node:crypto";

import { z } from "zod";

import {
  AnalyticsEventType,
  OrderStatus,
  PaymentSessionStatus,
  ProductStatus,
} from "@/generated/prisma/enums";
import { recordEvent } from "@/lib/analytics/events";
import { getPaymentAdapter } from "@/lib/payments/factory";
import { prisma } from "@/lib/prisma";

export const checkoutSchema = z
  .object({
    customerEmail: z.string().email("A valid email is required."),
    customerPhone: z.string().min(7).max(20).optional(),
    shippingName: z.string().min(1, "Shipping name is required."),
    shippingLine1: z.string().min(1, "Shipping address is required."),
    shippingLine2: z.string().optional(),
    shippingCity: z.string().min(1, "Shipping city is required."),
    shippingRegion: z.string().optional(),
    shippingPostalCode: z.string().optional(),
  })
  .strict();

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export class EmptyCartError extends Error {}
export class UnavailableProductError extends Error {}
export class OrderNotFoundError extends Error {}

const DEFAULT_BACKEND_URL = "http://localhost:3001";
const DEFAULT_FRONTEND_URL = "http://localhost:3000";

function getBackendUrl() {
  return (process.env.BACKEND_URL || DEFAULT_BACKEND_URL).replace(/\/$/, "");
}

function getFrontendUrl() {
  return (process.env.FRONTEND_URL || DEFAULT_FRONTEND_URL).replace(
    /\/$/,
    "",
  );
}

function toOrderDto(
  order: NonNullable<Awaited<ReturnType<typeof findOrderById>>>,
) {
  return {
    id: order.id,
    status: order.status,
    customerEmail: order.customerEmail,
    shippingName: order.shippingName,
    shippingLine1: order.shippingLine1,
    shippingLine2: order.shippingLine2,
    shippingCity: order.shippingCity,
    shippingRegion: order.shippingRegion,
    shippingPostalCode: order.shippingPostalCode,
    shippingCountry: order.shippingCountry,
    currency: order.currency,
    subtotalAmount: order.subtotalAmount,
    totalAmount: order.totalAmount,
    paidAt: order.paidAt,
    createdAt: order.createdAt,
    items: order.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      unitPriceAmount: item.unitPriceAmount,
      currency: item.currency,
      quantity: item.quantity,
      lineSubtotalAmount: item.lineSubtotalAmount,
    })),
  };
}

function findOrderById(orderId: string) {
  return prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
}

export async function getOrderDtoById(orderId: string) {
  const order = await findOrderById(orderId);
  if (!order) {
    throw new OrderNotFoundError("Order not found.");
  }
  return toOrderDto(order);
}

export const orderLookupSchema = z
  .object({
    orderId: z.string().min(1, "Order id is required."),
    email: z.string().email("A valid email is required."),
  })
  .strict();

export async function lookupOrder(orderId: string, email: string) {
  const order = await findOrderById(orderId);

  if (
    !order ||
    order.customerEmail.toLowerCase() !== email.toLowerCase()
  ) {
    throw new OrderNotFoundError(
      "No order was found matching that order id and email.",
    );
  }

  return toOrderDto(order);
}

export async function createOrderFromCart(
  cartTokenHash: string | null,
  input: CheckoutInput,
) {
  if (!cartTokenHash) {
    throw new EmptyCartError("Cart is empty.");
  }

  const cart = await prisma.cart.findUnique({
    where: { tokenHash: cartTokenHash },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    throw new EmptyCartError("Cart is empty.");
  }

  for (const item of cart.items) {
    if (item.product.status !== ProductStatus.ACTIVE) {
      throw new UnavailableProductError(
        `"${item.product.name}" is no longer available.`,
      );
    }
  }

  const currency = cart.items[0].product.currency;
  const subtotalAmount = cart.items.reduce(
    (sum, item) => sum + item.product.priceAmount * item.quantity,
    0,
  );

  const verificationToken = randomBytes(24).toString("base64url");

  const order = await prisma.order.create({
    data: {
      status: OrderStatus.PENDING_PAYMENT,
      customerEmail: input.customerEmail,
      customerPhone: input.customerPhone,
      shippingName: input.shippingName,
      shippingLine1: input.shippingLine1,
      shippingLine2: input.shippingLine2,
      shippingCity: input.shippingCity,
      shippingRegion: input.shippingRegion,
      shippingPostalCode: input.shippingPostalCode,
      currency,
      subtotalAmount,
      totalAmount: subtotalAmount,
      items: {
        create: cart.items.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          unitPriceAmount: item.product.priceAmount,
          currency: item.product.currency,
          quantity: item.quantity,
          lineSubtotalAmount: item.product.priceAmount * item.quantity,
        })),
      },
      paymentSession: {
        create: {
          verificationToken,
        },
      },
    },
    include: { items: true },
  });

  const adapter = getPaymentAdapter();
  const result = await adapter.initiateCheckout({
    orderId: order.id,
    verificationToken,
    amount: order.totalAmount,
    currency: order.currency,
    description: `Order ${order.id}`,
    customerEmail: order.customerEmail,
    customerPhone: order.customerPhone ?? undefined,
    returnUrl: `${getFrontendUrl()}/checkout/confirmation/${order.id}`,
    cancellationUrl: `${getFrontendUrl()}/checkout/confirmation/${order.id}?cancelled=1`,
    callbackUrl: `${getBackendUrl()}/api/checkout/callback`,
  });

  await prisma.paymentSession.update({
    where: { orderId: order.id },
    data: {
      checkoutUrl: result.checkoutUrl,
      checkoutId: result.providerReference,
    },
  });

  await prisma.cart.delete({ where: { id: cart.id } });

  return { orderId: order.id, checkoutUrl: result.checkoutUrl };
}

async function markOrderPaid(orderId: string, rawPayload?: unknown) {
  const order = await findOrderById(orderId);
  if (!order || order.status !== OrderStatus.PENDING_PAYMENT) {
    return;
  }

  await prisma.$transaction([
    prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.PAID, paidAt: new Date() },
    }),
    prisma.paymentSession.update({
      where: { orderId },
      data: {
        status: PaymentSessionStatus.COMPLETED,
        rawCallbackPayload: rawPayload
          ? JSON.parse(JSON.stringify(rawPayload))
          : undefined,
      },
    }),
    ...order.items
      .filter((item): item is typeof item & { productId: string } =>
        Boolean(item.productId),
      )
      .map(
        (item) => prisma.$executeRaw`
          UPDATE "InventoryItem"
          SET quantity = GREATEST(quantity - ${item.quantity}, 0)
          WHERE "productId" = ${item.productId}
        `,
      ),
  ]);

  recordEvent(AnalyticsEventType.ORDER_PLACED, orderId);
}

export async function completeMockPayment(orderId: string) {
  await markOrderPaid(orderId);
}

export async function handleHubtelCallback(payload: {
  ClientReference?: string;
  Status?: string;
}) {
  const verificationToken = payload.ClientReference;
  if (!verificationToken) {
    return;
  }

  const session = await prisma.paymentSession.findUnique({
    where: { verificationToken },
  });

  if (!session || session.status === PaymentSessionStatus.COMPLETED) {
    return;
  }

  const succeeded = payload.Status?.toLowerCase() === "success";
  if (succeeded) {
    await markOrderPaid(session.orderId, payload);
  } else {
    await prisma.paymentSession.update({
      where: { orderId: session.orderId },
      data: {
        status: PaymentSessionStatus.FAILED,
        rawCallbackPayload: JSON.parse(JSON.stringify(payload)),
      },
    });
    await prisma.order.update({
      where: { id: session.orderId },
      data: { status: OrderStatus.FAILED },
    });
  }
}

export async function cancelOrder(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.status !== OrderStatus.PENDING_PAYMENT) {
    return;
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: OrderStatus.CANCELLED },
  });
}
