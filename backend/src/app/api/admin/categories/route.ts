import { AdminRole } from "@/generated/prisma/enums";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";
import {
  categorySelect,
  createCategorySchema,
  createSlug,
  toCategoryDto,
} from "@/lib/catalog/category";
import { categoryErrorResponse } from "@/lib/catalog/errors";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const categories = await prisma.category.findMany({
    select: categorySelect,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return apiSuccess(categories.map(toCategoryDto));
}

export async function POST(request: Request) {
  const authorization = await requireAdminSession([AdminRole.SUPER_ADMIN]);

  if (!authorization.authorized) {
    return authorization.response;
  }

  const parsed = await parseJsonBody(request, createCategorySchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  const slug = parsed.data.slug || createSlug(parsed.data.name);

  if (slug.length < 2) {
    return apiError("VALIDATION_ERROR", "Request validation failed.", {
      status: 400,
      details: { slug: ["Name cannot produce a valid category slug."] },
    });
  }

  try {
    const category = await prisma.category.create({
      data: {
        ...parsed.data,
        slug,
        description: parsed.data.description || null,
      },
      select: categorySelect,
    });

    return apiSuccess(toCategoryDto(category), {
      status: 201,
      message: "Category created.",
    });
  } catch (error) {
    const response = categoryErrorResponse(error);
    if (response) return response;
    throw error;
  }
}
