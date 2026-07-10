import { Prisma } from "@/generated/prisma/client";
import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import {
  categorySelect,
  toCategoryDto,
  updateCategorySchema,
} from "@/lib/catalog/category";
import { categoryErrorResponse } from "@/lib/catalog/errors";
import { prisma } from "@/lib/prisma";

type CategoryRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: CategoryRouteContext,
) {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const category = await prisma.category.findUnique({
    where: { id: (await params).id },
    select: categorySelect,
  });

  if (!category) {
    return apiError("NOT_FOUND", "Category not found.", { status: 404 });
  }

  return apiSuccess(toCategoryDto(category));
}

export async function PATCH(
  request: Request,
  { params }: CategoryRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const parsed = await parseJsonBody(request, updateCategorySchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const category = await prisma.category.update({
      where: { id: (await params).id },
      data: {
        ...parsed.data,
        description:
          parsed.data.description === undefined
            ? undefined
            : parsed.data.description || null,
      },
      select: categorySelect,
    });

    return apiSuccess(toCategoryDto(category), {
      message: "Category updated.",
    });
  } catch (error) {
    const response = categoryErrorResponse(error);
    if (response) return response;
    throw error;
  }
}

export async function DELETE(
  _request: Request,
  { params }: CategoryRouteContext,
) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  try {
    const category = await prisma.$transaction(
      async (transaction) => {
        const existing = await transaction.category.findUnique({
          where: { id: (await params).id },
          select: {
            id: true,
            _count: { select: { products: true } },
          },
        });

        if (!existing) {
          return { result: "missing" as const };
        }

        if (existing._count.products > 0) {
          return { result: "in-use" as const };
        }

        await transaction.category.delete({ where: { id: existing.id } });
        return { result: "deleted" as const, id: existing.id };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );

    if (category.result === "missing") {
      return apiError("NOT_FOUND", "Category not found.", { status: 404 });
    }

    if (category.result === "in-use") {
      return apiError(
        "CONFLICT",
        "Categories containing products cannot be deleted. Deactivate this category instead.",
        { status: 409 },
      );
    }

    return apiSuccess(
      { deleted: true, id: category.id },
      { message: "Category deleted." },
    );
  } catch (error) {
    const response = categoryErrorResponse(error);
    if (response) return response;
    throw error;
  }
}
