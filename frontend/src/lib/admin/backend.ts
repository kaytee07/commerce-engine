import "server-only";

import { cookies } from "next/headers";

import type {
  AdminUser,
  AnalyticsOverview,
  ApiResponse,
  Category,
  OrderSummary,
  Product,
} from "@/lib/admin/contracts";

const DEFAULT_BACKEND_URL = "http://localhost:3001";

export function getBackendUrl() {
  return (process.env.BACKEND_URL || DEFAULT_BACKEND_URL).replace(/\/$/, "");
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(`${getBackendUrl()}/api/admin/me`, {
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
    cache: "no-store",
  });

  if (response.status === 401 || response.status === 403) {
    return null;
  }

  if (!response.ok) {
    throw new Error("The admin service is currently unavailable.");
  }

  const result = (await response.json()) as ApiResponse<AdminUser>;
  return result.success ? result.data : null;
}

export async function getCategories(): Promise<Category[]> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(`${getBackendUrl()}/api/admin/categories`, {
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Categories could not be loaded.");
  }

  const result = (await response.json()) as ApiResponse<Category[]>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function getProducts(): Promise<Product[]> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(`${getBackendUrl()}/api/admin/products`, {
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Products could not be loaded.");
  }

  const result = (await response.json()) as ApiResponse<Product[]>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function getOrders(): Promise<OrderSummary[]> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(`${getBackendUrl()}/api/admin/orders`, {
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Orders could not be loaded.");
  }

  const result = (await response.json()) as ApiResponse<OrderSummary[]>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function getAnalyticsOverview(): Promise<AnalyticsOverview> {
  const cookieHeader = (await cookies()).toString();
  const response = await fetch(
    `${getBackendUrl()}/api/admin/analytics/overview`,
    {
      headers: cookieHeader ? { cookie: cookieHeader } : undefined,
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Analytics could not be loaded.");
  }

  const result = (await response.json()) as ApiResponse<AnalyticsOverview>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}
