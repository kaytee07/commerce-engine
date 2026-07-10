import type { ZodType } from "zod";
import { ZodError } from "zod";

import type { ApiErrorDetails } from "@/lib/api/contracts";
import { apiError } from "@/lib/api/response";

function flattenZodError(error: ZodError): ApiErrorDetails {
  const fieldErrors = error.flatten().fieldErrors;
  const details: ApiErrorDetails = {};

  for (const [key, value] of Object.entries(fieldErrors)) {
    details[key] = Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : [];
  }

  return details;
}

export async function parseJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return {
      ok: false as const,
      response: apiError("BAD_REQUEST", "Request body must be valid JSON.", {
        status: 400,
      }),
    };
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    return {
      ok: false as const,
      response: apiError("VALIDATION_ERROR", "Request validation failed.", {
        status: 400,
        details: flattenZodError(result.error),
      }),
    };
  }

  return {
    ok: true as const,
    data: result.data,
  };
}
