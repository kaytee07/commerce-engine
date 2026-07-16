import { AnalyticsEventType, OrderStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

const DAILY_SERIES_DAYS = 30;
const TOP_PRODUCTS_LIMIT = 5;

function startOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function daysAgo(days: number) {
  const date = startOfDay(new Date());
  date.setDate(date.getDate() - days);
  return date;
}

export async function getAnalyticsOverview() {
  const windowStart = daysAgo(DAILY_SERIES_DAYS - 1);

  const [
    allTimeAggregate,
    last30DaysAggregate,
    funnelGroups,
    topProductGroups,
    dailyOrders,
    funnelEventGroups,
  ] = await Promise.all([
    prisma.order.aggregate({
      where: { status: OrderStatus.PAID },
      _sum: { totalAmount: true },
      _count: true,
    }),
    prisma.order.aggregate({
      where: { status: OrderStatus.PAID, createdAt: { gte: windowStart } },
      _sum: { totalAmount: true },
      _count: true,
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: true,
    }),
    prisma.orderItem.groupBy({
      by: ["productName"],
      where: { order: { status: OrderStatus.PAID } },
      _sum: { quantity: true, lineSubtotalAmount: true },
    }),
    prisma.order.findMany({
      where: { status: OrderStatus.PAID, createdAt: { gte: windowStart } },
      select: { createdAt: true, totalAmount: true },
    }),
    prisma.analyticsEvent.groupBy({
      by: ["type"],
      where: { createdAt: { gte: windowStart } },
      _count: true,
    }),
  ]);

  const revenueAllTime = allTimeAggregate._sum.totalAmount ?? 0;
  const ordersAllTime = allTimeAggregate._count;
  const revenueLast30Days = last30DaysAggregate._sum.totalAmount ?? 0;
  const ordersLast30Days = last30DaysAggregate._count;
  const averageOrderValue =
    ordersAllTime > 0 ? Math.round(revenueAllTime / ordersAllTime) : 0;

  const funnel: Record<OrderStatus, number> = {
    PENDING_PAYMENT: 0,
    PAID: 0,
    CANCELLED: 0,
    FAILED: 0,
  };
  for (const group of funnelGroups) {
    funnel[group.status] = group._count;
  }

  const topProducts = topProductGroups
    .map((group) => ({
      productName: group.productName,
      quantitySold: group._sum.quantity ?? 0,
      revenue: group._sum.lineSubtotalAmount ?? 0,
    }))
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, TOP_PRODUCTS_LIMIT);

  const dailyBuckets = new Map<string, { revenue: number; orders: number }>();
  for (let i = 0; i < DAILY_SERIES_DAYS; i += 1) {
    const date = daysAgo(DAILY_SERIES_DAYS - 1 - i);
    dailyBuckets.set(toDateKey(date), { revenue: 0, orders: 0 });
  }
  for (const order of dailyOrders) {
    const key = toDateKey(startOfDay(order.createdAt));
    const bucket = dailyBuckets.get(key);
    if (bucket) {
      bucket.revenue += order.totalAmount;
      bucket.orders += 1;
    }
  }

  const dailySales = Array.from(dailyBuckets.entries()).map(
    ([date, bucket]) => ({
      date,
      revenue: bucket.revenue,
      orders: bucket.orders,
    }),
  );

  const funnelEvents: Record<AnalyticsEventType, number> = {
    PRODUCT_VIEWED: 0,
    ADDED_TO_CART: 0,
    CHECKOUT_STARTED: 0,
    ORDER_PLACED: 0,
  };
  for (const group of funnelEventGroups) {
    funnelEvents[group.type] = group._count;
  }

  return {
    revenueAllTime,
    ordersAllTime,
    averageOrderValue,
    revenueLast30Days,
    ordersLast30Days,
    currency: "GHS",
    funnel,
    funnelEvents,
    topProducts,
    dailySales,
  };
}
