export type ApiMeta = {
  timestamp: string;
  requestId?: string;
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
  meta: ApiMeta;
};

export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION_ERROR"
  | "INTERNAL_ERROR";

export type ApiErrorDetails = Record<string, string[]>;

export type ApiFailure = {
  success: false;
  error: {
    code: ApiErrorCode;
    message: string;
    details?: ApiErrorDetails;
  };
  meta: ApiMeta;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
