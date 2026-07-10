import { getBackendUrl } from "@/lib/admin/backend";
import { proxyBackendResponse } from "@/lib/admin/proxy-response";

export async function POST(request: Request) {
  const response = await fetch(`${getBackendUrl()}/api/auth/logout`, {
    method: "POST",
    headers: {
      cookie: request.headers.get("cookie") || "",
    },
    cache: "no-store",
  });

  return proxyBackendResponse(response);
}
