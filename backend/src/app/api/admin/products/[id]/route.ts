import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import { productErrorResponse } from "@/lib/catalog/errors";
import {
  productSelect,
  resolveStatusTimestamps,
  toProductDto,
  updateProductSchema,
} from "@/lib/catalog/product";
import { prisma } from "@/lib/prisma";

type ProductRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: ProductRouteContext,
) {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const product = await prisma.product.findUnique({
    where: { id: (await params).id },
    select: productSelect,
  });

  if (!product) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  return apiSuccess(toProductDto(product));
}

export async function PATCH(
  request: Request,
  { params }: ProductRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const parsed = await parseJsonBody(request, updateProductSchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  const productId = (await params).id;

  const existing = await prisma.product.findUnique({
    where: { id: productId },
    select: { status: true, publishedAt: true },
  });

  if (!existing) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  if (parsed.data.categoryId) {
    const category = await prisma.category.findUnique({
      where: { id: parsed.data.categoryId },
      select: { id: true },
    });

    if (!category) {
      return apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: { categoryId: ["Selected category does not exist."] },
      });
    }
  }

  const statusTimestamps = resolveStatusTimestamps({
    nextStatus: parsed.data.status,
    currentStatus: existing.status,
    currentPublishedAt: existing.publishedAt,
  });

  try {
    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        ...parsed.data,
        description:
          parsed.data.description === undefined
            ? undefined
            : parsed.data.description || null,
        shortDescription:
          parsed.data.shortDescription === undefined
            ? undefined
            : parsed.data.shortDescription || null,
        compareAtAmount:
          parsed.data.compareAtAmount === undefined
            ? undefined
            : parsed.data.compareAtAmount,
        updatedById: authorization.session.user.id,
        ...statusTimestamps,
      },
      select: productSelect,
    });

    return apiSuccess(toProductDto(product), {
      message: "Product updated.",
    });
  } catch (error) {
    const response = productErrorResponse(error);
    if (response) return response;
    throw error;
  }
}

export async function DELETE(
  _request: Request,
  { params }: ProductRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const productId = (await params).id;

  try {
    await prisma.product.delete({
      where: { id: productId },
    });

    return apiSuccess(
      { deleted: true, id: productId },
      { message: "Product deleted." },
    );
  } catch (error) {
    const response = productErrorResponse(error);
    if (response) return response;
    throw error;
  }
}
