import { getBackendUrl } from "@/lib/admin/backend";
import { proxyBackendResponse } from "@/lib/admin/proxy-response";

export async function POST(request: Request) {
  const response = await fetch(`${getBackendUrl()}/api/auth/login`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: await request.text(),
    cache: "no-store",
  });

  return proxyBackendResponse(response);
}
