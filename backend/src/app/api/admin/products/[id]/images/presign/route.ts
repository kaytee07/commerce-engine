import { z } from "zod";

import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";
import { createPresignedProductImageUpload } from "@/lib/storage/product-images";

const presignProductImageSchema = z
  .object({
    contentType: z.string().trim().min(1),
    sizeBytes: z.number().int().positive(),
  })
  .strict();

type ProductImagePresignRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: Request,
  { params }: ProductImagePresignRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const productId = (await params).id;
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true },
  });

  if (!product) {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  const parsed = await parseJsonBody(request, presignProductImageSchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const presigned = await createPresignedProductImageUpload({
      productId,
      contentType: parsed.data.contentType,
      sizeBytes: parsed.data.sizeBytes,
    });

    if (!presigned.ok) {
      return presigned.response;
    }

    return apiSuccess(presigned.upload);
  } catch (error) {
    return apiError(
      "INTERNAL_ERROR",
      error instanceof Error
        ? error.message
        : "Product image upload could not be signed.",
      { status: 500 },
    );
  }
}
