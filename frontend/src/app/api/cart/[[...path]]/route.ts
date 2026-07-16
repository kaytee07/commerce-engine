import { getBackendUrl } from "@/lib/storefront/backend";
import { proxyBackendResponse } from "@/lib/cart/proxy-response";

type CartProxyContext = {
  params: Promise<{ path?: string[] }>;
};

async function forward(request: Request, context: CartProxyContext) {
  const path = (await context.params).path || [];
  const targetUrl = new URL(
    path.length
      ? `/api/cart/${path.map(encodeURIComponent).join("/")}`
      : "/api/cart",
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

export async function GET(request: Request, context: CartProxyContext) {
  return forward(request, context);
}

export async function POST(request: Request, context: CartProxyContext) {
  return forward(request, context);
}

export async function PATCH(request: Request, context: CartProxyContext) {
  return forward(request, context);
}

export async function DELETE(request: Request, context: CartProxyContext) {
  return forward(request, context);
}
