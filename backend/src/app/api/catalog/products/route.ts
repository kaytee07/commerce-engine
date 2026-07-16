import { ProductStatus } from "@/generated/prisma/enums";
import { apiSuccess } from "@/lib/api/response";
import {
  publicProductSummarySelect,
  toPublicProductSummaryDto,
} from "@/lib/catalog/storefront";
import { prisma } from "@/lib/prisma";

const DEFAULT_FEATURED_LIMIT = 4;
const MAX_LIMIT = 60;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const categorySlug = url.searchParams.get("category")?.trim() || undefined;
  const featured = url.searchParams.get("featured") === "true";
  const requestedLimit = Number(url.searchParams.get("limit"));
  const limit = featured
    ? Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, MAX_LIMIT)
      : DEFAULT_FEATURED_LIMIT
    : undefined;

  const products = await prisma.product.findMany({
    where: {
      status: ProductStatus.ACTIVE,
      ...(categorySlug
        ? { category: { slug: categorySlug, isActive: true } }
        : {}),
    },
    select: publicProductSummarySelect,
    orderBy: featured
      ? [{ publishedAt: "desc" }]
      : [{ publishedAt: "desc" }, { name: "asc" }],
    take: limit,
  });

  return apiSuccess(products.map(toPublicProductSummaryDto));
}
