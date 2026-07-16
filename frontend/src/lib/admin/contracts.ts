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

export type ProductImage = {
  id: string;
  url: string;
  altText: string | null;
};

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
  primaryImage: ProductImage | null;
  publishedAt: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type OrderStatus = "PENDING_PAYMENT" | "PAID" | "CANCELLED" | "FAILED";
export type FulfillmentStatus = "UNFULFILLED" | "FULFILLED";

export type OrderSummary = {
  id: string;
  customerEmail: string;
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  totalAmount: number;
  currency: string;
  itemCount: number;
  createdAt: string;
};

export type OrderItem = {
  id: string;
  productName: string;
  unitPriceAmount: number;
  currency: string;
  quantity: number;
  lineSubtotalAmount: number;
};

export type OrderDetail = {
  id: string;
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  customerEmail: string;
  customerPhone: string | null;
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

export type AnalyticsTopProduct = {
  productName: string;
  quantitySold: number;
  revenue: number;
};

export type AnalyticsDailySales = {
  date: string;
  revenue: number;
  orders: number;
};

export type AnalyticsEventType =
  | "PRODUCT_VIEWED"
  | "ADDED_TO_CART"
  | "CHECKOUT_STARTED"
  | "ORDER_PLACED";

export type AnalyticsOverview = {
  revenueAllTime: number;
  ordersAllTime: number;
  averageOrderValue: number;
  revenueLast30Days: number;
  ordersLast30Days: number;
  currency: string;
  funnel: Record<OrderStatus, number>;
  funnelEvents: Record<AnalyticsEventType, number>;
  topProducts: AnalyticsTopProduct[];
  dailySales: AnalyticsDailySales[];
};
