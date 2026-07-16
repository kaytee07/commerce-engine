import { NextResponse } from "next/server";

export async function proxyBackendResponse(response: Response) {
  const body = await response.text();
  const proxiedResponse = new NextResponse(body || null, {
    status: response.status,
    headers: {
      "content-type":
        response.headers.get("content-type") || "application/json",
    },
  });

  for (const cookie of response.headers.getSetCookie()) {
    proxiedResponse.headers.append("set-cookie", cookie);
  }

  return proxiedResponse;
}
