import "server-only";

import type {
  ApiResponse,
  PublicCategory,
  PublicProductDetail,
  PublicProductSummary,
} from "@/lib/storefront/contracts";

const DEFAULT_BACKEND_URL = "http://localhost:3001";
const REVALIDATE_SECONDS = 60;

export function getBackendUrl() {
  return (process.env.BACKEND_URL || DEFAULT_BACKEND_URL).replace(/\/$/, "");
}

async function fetchPublic<T>(path: string): Promise<T | null> {
  const response = await fetch(`${getBackendUrl()}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("The storefront service is currently unavailable.");
  }

  const result = (await response.json()) as ApiResponse<T>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function getCategories(): Promise<PublicCategory[]> {
  const data = await fetchPublic<PublicCategory[]>("/api/catalog/categories");
  return data ?? [];
}

export async function getCategory(
  slug: string,
): Promise<PublicCategory | null> {
  return fetchPublic<PublicCategory>(
    `/api/catalog/categories/${encodeURIComponent(slug)}`,
  );
}

export async function getFeaturedProducts(
  limit = 4,
): Promise<PublicProductSummary[]> {
  const data = await fetchPublic<PublicProductSummary[]>(
    `/api/catalog/products?featured=true&limit=${limit}`,
  );
  return data ?? [];
}

export async function getProductsByCategory(
  categorySlug: string,
): Promise<PublicProductSummary[]> {
  const data = await fetchPublic<PublicProductSummary[]>(
    `/api/catalog/products?category=${encodeURIComponent(categorySlug)}`,
  );
  return data ?? [];
}

export async function getProduct(
  slug: string,
): Promise<PublicProductDetail | null> {
  return fetchPublic<PublicProductDetail>(
    `/api/catalog/products/${encodeURIComponent(slug)}`,
  );
}
