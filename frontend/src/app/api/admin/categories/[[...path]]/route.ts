import { getBackendUrl } from "@/lib/admin/backend";
import { proxyBackendResponse } from "@/lib/admin/proxy-response";

type CategoryProxyContext = {
  params: Promise<{ path?: string[] }>;
};

async function forward(request: Request, context: CategoryProxyContext) {
  const path = (await context.params).path || [];
  const targetUrl = new URL(
    path.length
      ? `/api/admin/categories/${path.map(encodeURIComponent).join("/")}`
      : "/api/admin/categories",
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

export async function GET(request: Request, context: CategoryProxyContext) {
  return forward(request, context);
}

export async function POST(request: Request, context: CategoryProxyContext) {
  return forward(request, context);
}

export async function PATCH(request: Request, context: CategoryProxyContext) {
  return forward(request, context);
}

export async function DELETE(request: Request, context: CategoryProxyContext) {
  return forward(request, context);
}
