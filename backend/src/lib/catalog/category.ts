import { z } from "zod";

const categoryName = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters.")
  .max(80, "Name must contain at most 80 characters.");

const categorySlug = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Slug must contain at least 2 characters.")
  .max(80, "Slug must contain at most 80 characters.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug may contain lowercase letters, numbers, and single hyphens.",
  );

const categoryDescription = z
  .string()
  .trim()
  .max(500, "Description must contain at most 500 characters.")
  .nullable();

export const createCategorySchema = z
  .object({
    name: categoryName,
    slug: categorySlug.optional(),
    description: categoryDescription.optional(),
    isActive: z.boolean().optional(),
    sortOrder: z.number().int().min(0).max(10_000).optional(),
  })
  .strict();

export const updateCategorySchema = z
  .object({
    name: categoryName.optional(),
    slug: categorySlug.optional(),
    description: categoryDescription.optional(),
    isActive: z.boolean().optional(),
    sortOrder: z.number().int().min(0).max(10_000).optional(),
  })
  .strict()
  .refine((input) => Object.keys(input).length > 0, {
    message: "At least one category field is required.",
  });

export function createSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const categorySelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  isActive: true,
  sortOrder: true,
  createdAt: true,
  updatedAt: true,
  _count: {
    select: {
      products: true,
    },
  },
} as const;

export function toCategoryDto(input: {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  _count: { products: number };
}) {
  return {
    id: input.id,
    name: input.name,
    slug: input.slug,
    description: input.description,
    isActive: input.isActive,
    sortOrder: input.sortOrder,
    productCount: input._count.products,
    createdAt: input.createdAt.toISOString(),
    updatedAt: input.updatedAt.toISOString(),
  };
}
