import { getCartDtoByTokenHash } from "@/lib/cart/cart";
import { getCartTokenHash } from "@/lib/cart/token";
import { apiSuccess } from "@/lib/api/response";

export async function GET() {
  const tokenHash = await getCartTokenHash();
  const cart = await getCartDtoByTokenHash(tokenHash);
  return apiSuccess(cart);
}
