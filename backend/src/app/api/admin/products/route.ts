import { AdminRole, ProductStatus } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import {
  createProductSchema,
  createSlug,
  productSelect,
  resolveStatusTimestamps,
  toProductDto,
} from "@/lib/catalog/product";
import { productErrorResponse } from "@/lib/catalog/errors";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const products = await prisma.product.findMany({
    select: productSelect,
    orderBy: [{ updatedAt: "desc" }],
  });

  return apiSuccess(products.map(toProductDto));
}

export async function POST(request: Request) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const parsed = await parseJsonBody(request, createProductSchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  const slug = parsed.data.slug || createSlug(parsed.data.name);

  if (slug.length < 2) {
    return apiError("VALIDATION_ERROR", "Request validation failed.", {
      status: 400,
      details: { slug: ["Name cannot produce a valid product slug."] },
    });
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

  const userId = authorization.session.user.id;
  const statusTimestamps = resolveStatusTimestamps({
    nextStatus: parsed.data.status ?? ProductStatus.DRAFT,
    currentStatus: ProductStatus.DRAFT,
    currentPublishedAt: null,
  });

  try {
    const product = await prisma.product.create({
      data: {
        name: parsed.data.name,
        slug,
        sku: parsed.data.sku,
        description: parsed.data.description || null,
        shortDescription: parsed.data.shortDescription || null,
        status: parsed.data.status,
        priceAmount: parsed.data.priceAmount,
        compareAtAmount: parsed.data.compareAtAmount ?? null,
        categoryId: parsed.data.categoryId ?? null,
        createdById: userId,
        updatedById: userId,
        ...statusTimestamps,
        inventory: {
          create: {
            quantity: 0,
            trackInventory: true,
          },
        },
      },
      select: productSelect,
    });

    return apiSuccess(toProductDto(product), {
      status: 201,
      message: "Product created.",
    });
  } catch (error) {
    const response = productErrorResponse(error);
    if (response) return response;
    throw error;
  }
}
