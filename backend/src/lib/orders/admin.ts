import { z } from "zod";

import { FulfillmentStatus, OrderStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export const updateFulfillmentSchema = z
  .object({
    fulfillmentStatus: z.enum(["UNFULFILLED", "FULFILLED"]),
  })
  .strict();

export class OrderNotFoundError extends Error {}
export class OrderNotPaidError extends Error {}

const orderListSelect = {
  id: true,
  customerEmail: true,
  status: true,
  fulfillmentStatus: true,
  totalAmount: true,
  currency: true,
  createdAt: true,
  items: { select: { quantity: true } },
} as const;

function toOrderSummaryDto(
  order: Awaited<ReturnType<typeof listOrders>>[number],
) {
  return {
    id: order.id,
    customerEmail: order.customerEmail,
    status: order.status,
    fulfillmentStatus: order.fulfillmentStatus,
    totalAmount: order.totalAmount,
    currency: order.currency,
    itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
    createdAt: order.createdAt,
  };
}

function listOrders() {
  return prisma.order.findMany({
    select: orderListSelect,
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminOrderList() {
  const orders = await listOrders();
  return orders.map(toOrderSummaryDto);
}

function findOrderById(orderId: string) {
  return prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
}

function toOrderDetailDto(
  order: NonNullable<Awaited<ReturnType<typeof findOrderById>>>,
) {
  return {
    id: order.id,
    status: order.status,
    fulfillmentStatus: order.fulfillmentStatus,
    customerEmail: order.customerEmail,
    customerPhone: order.customerPhone,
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

export async function getAdminOrderDetail(orderId: string) {
  const order = await findOrderById(orderId);
  if (!order) {
    throw new OrderNotFoundError("Order not found.");
  }
  return toOrderDetailDto(order);
}

export async function updateOrderFulfillment(
  orderId: string,
  fulfillmentStatus: FulfillmentStatus,
) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });

  if (!order) {
    throw new OrderNotFoundError("Order not found.");
  }

  if (order.status !== OrderStatus.PAID) {
    throw new OrderNotPaidError(
      "Only paid orders can have their fulfillment status changed.",
    );
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { fulfillmentStatus },
  });

  return getAdminOrderDetail(orderId);
}
