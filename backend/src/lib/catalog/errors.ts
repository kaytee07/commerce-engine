import { Prisma } from "@/generated/prisma/client";
import { apiError } from "@/lib/api/response";

export function categoryErrorResponse(error: unknown) {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
    return null;
  }

  if (error.code === "P2002") {
    return apiError(
      "CONFLICT",
      "A category with that name or slug already exists.",
      { status: 409 },
    );
  }

  if (error.code === "P2025") {
    return apiError("NOT_FOUND", "Category not found.", { status: 404 });
  }

  if (error.code === "P2034") {
    return apiError(
      "CONFLICT",
      "The category changed during this request. Please try again.",
      { status: 409 },
    );
  }

  return null;
}

function targetFields(error: Prisma.PrismaClientKnownRequestError): string[] {
  // Prisma's classic `meta.target` shape is documented, but the
  // `@prisma/adapter-pg` driver adapter (used here) nests the actual
  // constraint field names under `meta.driverAdapterError.cause.constraint.fields`
  // instead. Both shapes are checked so this keeps working if the driver
  // adapter error shape changes again.
  const target = error.meta?.target;
  if (Array.isArray(target)) {
    return target.filter((item): item is string => typeof item === "string");
  }
  if (typeof target === "string") {
    return [target];
  }

  const driverAdapterError = error.meta?.driverAdapterError;
  if (driverAdapterError && typeof driverAdapterError === "object") {
    const cause = (driverAdapterError as { cause?: unknown }).cause;
    if (cause && typeof cause === "object") {
      const constraint = (cause as { constraint?: unknown }).constraint;
      if (constraint && typeof constraint === "object") {
        const fields = (constraint as { fields?: unknown }).fields;
        if (Array.isArray(fields)) {
          return fields.filter(
            (item): item is string => typeof item === "string",
          );
        }
      }
    }
  }

  return [];
}

export function productErrorResponse(error: unknown) {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
    return null;
  }

  if (error.code === "P2002") {
    const fields = targetFields(error);

    if (fields.includes("sku")) {
      return apiError("CONFLICT", "A product with that SKU already exists.", {
        status: 409,
        details: { sku: ["This SKU is already in use."] },
      });
    }

    if (fields.includes("slug")) {
      return apiError(
        "CONFLICT",
        "A product with that slug already exists.",
        { status: 409, details: { slug: ["This slug is already in use."] } },
      );
    }

    return apiError(
      "CONFLICT",
      "A product with that slug or SKU already exists.",
      { status: 409 },
    );
  }

  if (error.code === "P2025") {
    return apiError("NOT_FOUND", "Product not found.", { status: 404 });
  }

  if (error.code === "P2034") {
    return apiError(
      "CONFLICT",
      "The product changed during this request. Please try again.",
      { status: 409 },
    );
  }

  return null;
}
