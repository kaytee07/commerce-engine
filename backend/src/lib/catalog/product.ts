import { z } from "zod";

import { ProductStatus } from "@/generated/prisma/enums";

const productName = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters.")
  .max(160, "Name must contain at most 160 characters.");

const productSlug = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Slug must contain at least 2 characters.")
  .max(160, "Slug must contain at most 160 characters.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug may contain lowercase letters, numbers, and single hyphens.",
  );

const productSku = z
  .string()
  .trim()
  .toUpperCase()
  .min(2, "SKU must contain at least 2 characters.")
  .max(40, "SKU must contain at most 40 characters.")
  .regex(
    /^[A-Z0-9]+(?:[-_][A-Z0-9]+)*$/,
    "SKU may contain letters, numbers, hyphens, and underscores.",
  );

const productDescription = z
  .string()
  .trim()
  .max(5000, "Description must contain at most 5000 characters.")
  .nullable();

const productShortDescription = z
  .string()
  .trim()
  .max(240, "Short description must contain at most 240 characters.")
  .nullable();

const productPrice = z
  .number()
  .int("Price must be a whole number of minor currency units.")
  .min(0, "Price cannot be negative.")
  .max(100_000_000, "Price is too large.");

const productCategoryId = z.string().min(1).nullable();

export const createProductSchema = z
  .object({
    name: productName,
    slug: productSlug.optional(),
    sku: productSku,
    description: productDescription.optional(),
    shortDescription: productShortDescription.optional(),
    status: z.enum(ProductStatus).optional(),
    priceAmount: productPrice,
    compareAtAmount: productPrice.nullable().optional(),
    categoryId: productCategoryId.optional(),
  })
  .strict()
  .refine(
    (input) =>
      input.compareAtAmount == null || input.compareAtAmount > input.priceAmount,
    {
      message: "Compare-at price must be greater than the price.",
      path: ["compareAtAmount"],
    },
  );

export const updateProductSchema = z
  .object({
    name: productName.optional(),
    slug: productSlug.optional(),
    sku: productSku.optional(),
    description: productDescription.optional(),
    shortDescription: productShortDescription.optional(),
    status: z.enum(ProductStatus).optional(),
    priceAmount: productPrice.optional(),
    compareAtAmount: productPrice.nullable().optional(),
    categoryId: productCategoryId.optional(),
  })
  .strict()
  .refine((input) => Object.keys(input).length > 0, {
    message: "At least one product field is required.",
  })
  .refine(
    (input) =>
      input.compareAtAmount == null ||
      input.priceAmount == null ||
      input.compareAtAmount > input.priceAmount,
    {
      message: "Compare-at price must be greater than the price.",
      path: ["compareAtAmount"],
    },
  );

export function createSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

export const productSelect = {
  id: true,
  name: true,
  slug: true,
  sku: true,
  description: true,
  shortDescription: true,
  status: true,
  priceAmount: true,
  compareAtAmount: true,
  currency: true,
  publishedAt: true,
  archivedAt: true,
  createdAt: true,
  updatedAt: true,
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
    },
  },
  inventory: {
    select: {
      quantity: true,
      trackInventory: true,
      lowStockThreshold: true,
    },
  },
  images: {
    select: {
      id: true,
      publicUrl: true,
      altText: true,
      sortOrder: true,
    },
    orderBy: { sortOrder: "asc" },
    take: 1,
  },
} as const;

type ProductSelectResult = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  shortDescription: string | null;
  status: ProductStatus;
  priceAmount: number;
  compareAtAmount: number | null;
  currency: string;
  publishedAt: Date | null;
  archivedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  category: { id: string; name: string; slug: string } | null;
  inventory: {
    quantity: number;
    trackInventory: boolean;
    lowStockThreshold: number;
  } | null;
  images: {
    id: string;
    publicUrl: string;
    altText: string | null;
    sortOrder: number;
  }[];
};

export function toProductDto(input: ProductSelectResult) {
  return {
    id: input.id,
    name: input.name,
    slug: input.slug,
    sku: input.sku,
    description: input.description,
    shortDescription: input.shortDescription,
    status: input.status,
    priceAmount: input.priceAmount,
    compareAtAmount: input.compareAtAmount,
    currency: input.currency,
    category: input.category,
    stockQuantity: input.inventory?.quantity ?? 0,
    trackInventory: input.inventory?.trackInventory ?? true,
    lowStockThreshold: input.inventory?.lowStockThreshold ?? 5,
    primaryImage: input.images[0]
      ? {
          id: input.images[0].id,
          url: input.images[0].publicUrl,
          altText: input.images[0].altText,
        }
      : null,
    publishedAt: input.publishedAt ? input.publishedAt.toISOString() : null,
    archivedAt: input.archivedAt ? input.archivedAt.toISOString() : null,
    createdAt: input.createdAt.toISOString(),
    updatedAt: input.updatedAt.toISOString(),
  };
}

export function resolveStatusTimestamps(input: {
  nextStatus: ProductStatus | undefined;
  currentStatus: ProductStatus;
  currentPublishedAt: Date | null;
}): { publishedAt?: Date | null; archivedAt?: Date | null } {
  if (!input.nextStatus || input.nextStatus === input.currentStatus) {
    return {};
  }

  if (input.nextStatus === ProductStatus.ACTIVE) {
    return {
      publishedAt: input.currentPublishedAt ?? new Date(),
      archivedAt: null,
    };
  }

  if (input.nextStatus === ProductStatus.ARCHIVED) {
    return { archivedAt: new Date() };
  }

  return { archivedAt: null };
}
