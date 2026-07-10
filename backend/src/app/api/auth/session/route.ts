import { toAdminSessionDto } from "@/lib/auth/dto";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { apiSuccess } from "@/lib/api/response";

export async function GET() {
  const session = await getCurrentAdminSession();

  return apiSuccess({
    authenticated: Boolean(session),
    user: session ? toAdminSessionDto(session.user) : null,
  });
}
