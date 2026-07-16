import { AnalyticsEventType, ProductStatus } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { recordEvent } from "@/lib/analytics/events";
import {
  publicProductDetailSelect,
  toPublicProductDetailDto,
} from "@/lib/catalog/storefront";
import { prisma } from "@/lib/prisma";

type ProductRouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: Request,
  { params }: ProductRouteContext,
) {
  const { slug } = await params;

  const product = await prisma.product.findFirst({
    where: { slug, status: ProductStatus.ACTIVE },
    select: publicProductDetailSelect,
  });

  if (!product) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  recordEvent(AnalyticsEventType.PRODUCT_VIEWED, product.id);

  return apiSuccess(toPublicProductDetailDto(product));
}
