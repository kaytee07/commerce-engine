import { ProductStatus } from "@/generated/prisma/enums";

export const publicCategorySelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  _count: {
    select: {
      products: { where: { status: ProductStatus.ACTIVE } },
    },
  },
} as const;

type PublicCategorySelectResult = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  _count: { products: number };
};

export function toPublicCategoryDto(input: PublicCategorySelectResult) {
  return {
    id: input.id,
    name: input.name,
    slug: input.slug,
    description: input.description,
    productCount: input._count.products,
  };
}

export const publicProductSummarySelect = {
  id: true,
  name: true,
  slug: true,
  shortDescription: true,
  priceAmount: true,
  compareAtAmount: true,
  currency: true,
  category: {
    select: { id: true, name: true, slug: true },
  },
  inventory: {
    select: { quantity: true, trackInventory: true },
  },
  images: {
    select: {
      id: true,
      publicUrl: true,
      altText: true,
    },
    orderBy: { sortOrder: "asc" },
    take: 1,
  },
} as const;

export const publicProductDetailSelect = {
  ...publicProductSummarySelect,
  description: true,
} as const;

type PublicProductSelectResult = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  description?: string | null;
  priceAmount: number;
  compareAtAmount: number | null;
  currency: string;
  category: { id: string; name: string; slug: string } | null;
  inventory: { quantity: number; trackInventory: boolean } | null;
  images: { id: string; publicUrl: string; altText: string | null }[];
};

function resolveInStock(
  inventory: { quantity: number; trackInventory: boolean } | null,
) {
  if (!inventory || !inventory.trackInventory) return true;
  return inventory.quantity > 0;
}

export function toPublicProductSummaryDto(input: PublicProductSelectResult) {
  return {
    id: input.id,
    name: input.name,
    slug: input.slug,
    shortDescription: input.shortDescription,
    priceAmount: input.priceAmount,
    compareAtAmount: input.compareAtAmount,
    currency: input.currency,
    category: input.category,
    inStock: resolveInStock(input.inventory),
    primaryImage: input.images[0]
      ? {
          id: input.images[0].id,
          url: input.images[0].publicUrl,
          altText: input.images[0].altText,
        }
      : null,
  };
}

export function toPublicProductDetailDto(
  input: PublicProductSelectResult & { description: string | null },
) {
  return {
    ...toPublicProductSummaryDto(input),
    description: input.description,
  };
}
