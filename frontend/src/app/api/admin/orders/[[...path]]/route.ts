import { getBackendUrl } from "@/lib/admin/backend";
import { proxyBackendResponse } from "@/lib/admin/proxy-response";

type OrderProxyContext = {
  params: Promise<{ path?: string[] }>;
};

async function forward(request: Request, context: OrderProxyContext) {
  const path = (await context.params).path || [];
  const targetUrl = new URL(
    path.length
      ? `/api/admin/orders/${path.map(encodeURIComponent).join("/")}`
      : "/api/admin/orders",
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

export async function GET(request: Request, context: OrderProxyContext) {
  return forward(request, context);
}

export async function PATCH(request: Request, context: OrderProxyContext) {
  return forward(request, context);
}
