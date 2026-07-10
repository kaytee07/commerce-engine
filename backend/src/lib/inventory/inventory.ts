import { z } from "zod";

const inventoryQuantity = z
  .number()
  .int("Quantity must be a whole number.")
  .min(0, "Quantity cannot be negative.")
  .max(1_000_000_000, "Quantity is too large.");

const inventoryThreshold = z
  .number()
  .int("Low stock threshold must be a whole number.")
  .min(0, "Low stock threshold cannot be negative.")
  .max(1_000_000, "Low stock threshold is too large.");

export const updateInventorySchema = z
  .object({
    quantity: inventoryQuantity.optional(),
    trackInventory: z.boolean().optional(),
    lowStockThreshold: inventoryThreshold.optional(),
  })
  .strict()
  .refine((input) => Object.keys(input).length > 0, {
    message: "At least one inventory field is required.",
  });
