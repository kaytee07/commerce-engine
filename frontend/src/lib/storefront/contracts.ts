export type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
  meta: { timestamp: string; requestId?: string };
};

export type ApiFailure = {
  success: false;
  error: { code: string; message: string; details?: Record<string, string[]> };
  meta: { timestamp: string; requestId?: string };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type PublicCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  productCount: number;
};

export type PublicProductSummary = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  priceAmount: number;
  compareAtAmount: number | null;
  currency: string;
  category: { id: string; name: string; slug: string } | null;
  inStock: boolean;
  primaryImage: {
    id: string;
    url: string;
    altText: string | null;
  } | null;
};

export type PublicProductDetail = PublicProductSummary & {
  description: string | null;
};
