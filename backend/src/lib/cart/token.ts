import { createHash, randomBytes } from "node:crypto";

import { cookies } from "next/headers";

const DEFAULT_CART_COOKIE_NAME = "cart_token";
const CART_COOKIE_TTL_DAYS = 30;

function getCartCookieName() {
  return process.env.CART_COOKIE_NAME || DEFAULT_CART_COOKIE_NAME;
}

function hashCartToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function getCartCookieExpiry() {
  return new Date(Date.now() + CART_COOKIE_TTL_DAYS * 24 * 60 * 60 * 1000);
}

export async function getCartTokenHash() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(getCartCookieName())?.value;
  return rawToken ? hashCartToken(rawToken) : null;
}

export async function createCartTokenHash() {
  const rawToken = randomBytes(32).toString("base64url");
  const tokenHash = hashCartToken(rawToken);

  const cookieStore = await cookies();
  cookieStore.set(getCartCookieName(), rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: getCartCookieExpiry(),
    path: "/",
  });

  return tokenHash;
}
