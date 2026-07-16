import type {
  InitiateCheckoutInput,
  InitiateCheckoutResult,
  PaymentAdapter,
} from "@/lib/payments/adapter";

const HUBTEL_INITIATE_URL = "https://payproxyapi.hubtel.com/items/initiate";

type HubtelInitiateResponse = {
  responseCode: string;
  data?: {
    checkoutUrl: string;
    checkoutId: string;
    clientReference: string;
  };
  message?: string;
};

export class HubtelPaymentAdapter implements PaymentAdapter {
  constructor(
    private readonly clientId: string,
    private readonly clientSecret: string,
    private readonly merchantAccountNumber: string,
  ) {}

  async initiateCheckout(
    input: InitiateCheckoutInput,
  ): Promise<InitiateCheckoutResult> {
    const authorization = Buffer.from(
      `${this.clientId}:${this.clientSecret}`,
    ).toString("base64");

    const response = await fetch(HUBTEL_INITIATE_URL, {
      method: "POST",
      headers: {
        authorization: `Basic ${authorization}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        merchantAccountNumber: this.merchantAccountNumber,
        totalAmount: input.amount / 100,
        description: input.description,
        callbackUrl: input.callbackUrl,
        returnUrl: input.returnUrl,
        cancellationUrl: input.cancellationUrl,
        payeeEmail: input.customerEmail,
        payeeMobileNumber: input.customerPhone,
        clientReference: input.verificationToken,
      }),
    });

    const body = (await response.json()) as HubtelInitiateResponse;

    if (!response.ok || body.responseCode !== "0000" || !body.data) {
      throw new Error(
        body.message || "Hubtel checkout initiation failed.",
      );
    }

    return {
      checkoutUrl: body.data.checkoutUrl,
      providerReference: body.data.checkoutId,
    };
  }
}
