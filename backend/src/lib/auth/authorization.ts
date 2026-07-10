import type { AdminRole } from "@/generated/prisma/enums";
import { apiError } from "@/lib/api/response";
import { getCurrentAdminSession } from "@/lib/auth/session";

export async function requireAdminSession(allowedRoles?: AdminRole[]) {
  const session = await getCurrentAdminSession();

  if (!session) {
    return {
      authorized: false as const,
      response: apiError("UNAUTHORIZED", "Authentication is required.", {
        status: 401,
      }),
    };
  }

  if (!session.user.isActive) {
    return {
      authorized: false as const,
      response: apiError("FORBIDDEN", "This admin account is inactive.", {
        status: 403,
      }),
    };
  }

  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    return {
      authorized: false as const,
      response: apiError(
        "FORBIDDEN",
        "You do not have permission to perform this action.",
        { status: 403 },
      ),
    };
  }

  return {
    authorized: true as const,
    session,
  };
}
