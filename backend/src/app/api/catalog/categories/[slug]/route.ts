import { apiError, apiSuccess } from "@/lib/api/response";
import { publicCategorySelect, toPublicCategoryDto } from "@/lib/catalog/storefront";
import { prisma } from "@/lib/prisma";

type CategoryRouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: Request,
  { params }: CategoryRouteContext,
) {
  const { slug } = await params;

  const category = await prisma.category.findFirst({
    where: { slug, isActive: true },
    select: publicCategorySelect,
  });

  if (!category) {
    return apiError("NOT_FOUND", "Category not found.", { status: 404 });
  }

  return apiSuccess(toPublicCategoryDto(category));
}
