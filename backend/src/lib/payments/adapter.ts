export type InitiateCheckoutInput = {
  orderId: string;
  verificationToken: string;
  amount: number;
  currency: string;
  description: string;
  customerEmail: string;
  customerPhone?: string;
  returnUrl: string;
  cancellationUrl: string;
  callbackUrl: string;
};

export type InitiateCheckoutResult = {
  checkoutUrl: string;
  providerReference: string;
};

export interface PaymentAdapter {
  initiateCheckout(
    input: InitiateCheckoutInput,
  ): Promise<InitiateCheckoutResult>;
}
