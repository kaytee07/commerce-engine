import type { PaymentAdapter } from "@/lib/payments/adapter";
import { HubtelPaymentAdapter } from "@/lib/payments/hubtel";
import { MockPaymentAdapter } from "@/lib/payments/mock";

const DEFAULT_FRONTEND_URL = "http://localhost:3000";

export function isMockPaymentsActive() {
  return !(
    process.env.HUBTEL_CLIENT_ID &&
    process.env.HUBTEL_CLIENT_SECRET &&
    process.env.HUBTEL_MERCHANT_ACCOUNT_NUMBER
  );
}

export function getPaymentAdapter(): PaymentAdapter {
  if (!isMockPaymentsActive()) {
    return new HubtelPaymentAdapter(
      process.env.HUBTEL_CLIENT_ID!,
      process.env.HUBTEL_CLIENT_SECRET!,
      process.env.HUBTEL_MERCHANT_ACCOUNT_NUMBER!,
    );
  }

  return new MockPaymentAdapter(
    process.env.FRONTEND_URL || DEFAULT_FRONTEND_URL,
  );
}
