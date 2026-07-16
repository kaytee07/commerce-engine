import type {
  InitiateCheckoutInput,
  InitiateCheckoutResult,
  PaymentAdapter,
} from "@/lib/payments/adapter";

export class MockPaymentAdapter implements PaymentAdapter {
  constructor(private readonly frontendUrl: string) {}

  async initiateCheckout(
    input: InitiateCheckoutInput,
  ): Promise<InitiateCheckoutResult> {
    const checkoutUrl = new URL(
      `/checkout/mock/${input.orderId}`,
      this.frontendUrl,
    );
    checkoutUrl.searchParams.set("token", input.verificationToken);

    return {
      checkoutUrl: checkoutUrl.toString(),
      providerReference: `mock_${input.orderId}`,
    };
  }
}
