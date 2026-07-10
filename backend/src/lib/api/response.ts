import { NextResponse } from "next/server";

import type {
  ApiErrorCode,
  ApiErrorDetails,
  ApiFailure,
  ApiMeta,
  ApiSuccess,
} from "@/lib/api/contracts";

function createMeta(requestId?: string): ApiMeta {
  return {
    timestamp: new Date().toISOString(),
    requestId,
  };
}

export function apiSuccess<T>(
  data: T,
  init?: {
    message?: string;
    status?: number;
    requestId?: string;
  },
) {
  const body: ApiSuccess<T> = {
    success: true,
    data,
    message: init?.message,
    meta: createMeta(init?.requestId),
  };

  return NextResponse.json(body, { status: init?.status ?? 200 });
}

export function apiError(
  code: ApiErrorCode,
  message: string,
  init?: {
    details?: ApiErrorDetails;
    status?: number;
    requestId?: string;
  },
) {
  const body: ApiFailure = {
    success: false,
    error: {
      code,
      message,
      details: init?.details,
    },
    meta: createMeta(init?.requestId),
  };

  return NextResponse.json(body, { status: init?.status ?? 500 });
}
