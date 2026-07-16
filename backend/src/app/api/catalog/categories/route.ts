import { apiSuccess } from "@/lib/api/response";
import { publicCategorySelect, toPublicCategoryDto } from "@/lib/catalog/storefront";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    select: publicCategorySelect,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return apiSuccess(categories.map(toPublicCategoryDto));
}
