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

export type CartItem = {
  id: string;
  product: {
    id: string;
    name: string;
    slug: string;
    priceAmount: number;
    currency: string;
  };
  quantity: number;
  lineSubtotalAmount: number;
};

export type Cart = {
  items: CartItem[];
  subtotalAmount: number;
  currency: string | null;
  itemCount: number;
};
