export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "STAFF";
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
  meta: {
    timestamp: string;
    requestId?: string;
  };
};

export type ApiFailure = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
  meta: {
    timestamp: string;
    requestId?: string;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
  productCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ProductStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";

export type Product = {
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
  category: { id: string; name: string; slug: string } | null;
  stockQuantity: number;
  trackInventory: boolean;
  lowStockThreshold: number;
  publishedAt: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
