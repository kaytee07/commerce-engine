import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import { productErrorResponse } from "@/lib/catalog/errors";
import { productSelect, toProductDto } from "@/lib/catalog/product";
import { updateInventorySchema } from "@/lib/inventory/inventory";
import { prisma } from "@/lib/prisma";

type InventoryRouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: Request,
  { params }: InventoryRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const parsed = await parseJsonBody(request, updateInventorySchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  const productId = (await params).id;

  const existing = await prisma.inventoryItem.findUnique({
    where: { productId },
    select: { id: true },
  });

  if (!existing) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  try {
    await prisma.inventoryItem.update({
      where: { productId },
      data: parsed.data,
    });

    const product = await prisma.product.findUniqueOrThrow({
      where: { id: productId },
      select: productSelect,
    });

    return apiSuccess(toProductDto(product), {
      message: "Inventory updated.",
    });
  } catch (error) {
    const response = productErrorResponse(error);
    if (response) return response;
    throw error;
  }
}
