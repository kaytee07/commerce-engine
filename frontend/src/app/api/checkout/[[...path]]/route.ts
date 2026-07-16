import { getBackendUrl } from "@/lib/storefront/backend";
import { proxyBackendResponse } from "@/lib/cart/proxy-response";

type CheckoutProxyContext = {
  params: Promise<{ path?: string[] }>;
};

async function forward(request: Request, context: CheckoutProxyContext) {
  const path = (await context.params).path || [];
  const targetUrl = new URL(
    path.length
      ? `/api/checkout/${path.map(encodeURIComponent).join("/")}`
      : "/api/checkout",
    getBackendUrl(),
  );

  const contentType = request.headers.get("content-type");
  const response = await fetch(targetUrl, {
    method: request.method,
    headers: {
      cookie: request.headers.get("cookie") || "",
      ...(contentType ? { "content-type": contentType } : {}),
    },
    body:
      request.method === "GET" || request.method === "HEAD"
        ? undefined
        : await request.text(),
    cache: "no-store",
  });

  return proxyBackendResponse(response);
}

export async function GET(request: Request, context: CheckoutProxyContext) {
  return forward(request, context);
}

export async function POST(request: Request, context: CheckoutProxyContext) {
  return forward(request, context);
}
