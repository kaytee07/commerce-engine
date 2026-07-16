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

export type CheckoutInput = {
  customerEmail: string;
  customerPhone?: string;
  shippingName: string;
  shippingLine1: string;
  shippingLine2?: string;
  shippingCity: string;
  shippingRegion?: string;
  shippingPostalCode?: string;
};

export type CheckoutResult = {
  orderId: string;
  checkoutUrl: string;
};

export type OrderStatus = "PENDING_PAYMENT" | "PAID" | "CANCELLED" | "FAILED";

export type OrderItem = {
  id: string;
  productName: string;
  unitPriceAmount: number;
  currency: string;
  quantity: number;
  lineSubtotalAmount: number;
};

export type Order = {
  id: string;
  status: OrderStatus;
  customerEmail: string;
  shippingName: string;
  shippingLine1: string;
  shippingLine2: string | null;
  shippingCity: string;
  shippingRegion: string | null;
  shippingPostalCode: string | null;
  shippingCountry: string;
  currency: string;
  subtotalAmount: number;
  totalAmount: number;
  paidAt: string | null;
  createdAt: string;
  items: OrderItem[];
};
