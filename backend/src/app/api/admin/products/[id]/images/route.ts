import { z } from "zod";

import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import { productSelect, toProductDto } from "@/lib/catalog/product";
import { prisma } from "@/lib/prisma";
import { verifyProductImageUpload } from "@/lib/storage/product-images";

const completeProductImageSchema = z
  .object({
    storageKey: z.string().trim().min(1),
    contentType: z.string().trim().min(1),
    sizeBytes: z.number().int().positive(),
    altText: z.string().trim().max(160).nullable().optional(),
  })
  .strict();

type ProductImagesRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: Request,
  { params }: ProductImagesRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const productId = (await params).id;
  const existingProduct = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true },
  });

  if (!existingProduct) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  const parsed = await parseJsonBody(request, completeProductImageSchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  let uploaded: Awaited<ReturnType<typeof verifyProductImageUpload>>;

  try {
    uploaded = await verifyProductImageUpload({
      productId,
      storageKey: parsed.data.storageKey,
      contentType: parsed.data.contentType,
      sizeBytes: parsed.data.sizeBytes,
    });
  } catch (error) {
    return apiError(
      "INTERNAL_ERROR",
      error instanceof Error ? error.message : "Product image upload failed.",
      { status: 500 },
    );
  }

  if (!uploaded.ok) {
    return uploaded.response;
  }

  const product = await prisma.$transaction(async (transaction) => {
    await transaction.productImage.deleteMany({
      where: { productId },
    });

    await transaction.productImage.create({
      data: {
        productId,
        storageKey: uploaded.image.storageKey,
        publicUrl: uploaded.image.publicUrl,
        altText: parsed.data.altText || null,
        mimeType: uploaded.image.mimeType,
        sizeBytes: uploaded.image.sizeBytes,
        sortOrder: 0,
      },
    });

    return transaction.product.update({
      where: { id: productId },
      data: { updatedById: authorization.session.user.id },
      select: productSelect,
    });
  });

  return apiSuccess(toProductDto(product), {
    status: 201,
    message: "Product image uploaded.",
  });
}
