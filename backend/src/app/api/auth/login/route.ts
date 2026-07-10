import { prisma } from "@/lib/prisma";
import { ensureBootstrapAdmin } from "@/lib/auth/bootstrap";
import { toAdminSessionDto } from "@/lib/auth/dto";
import { verifyPassword } from "@/lib/auth/password";
import { createAdminSession } from "@/lib/auth/session";
import { adminLoginSchema } from "@/lib/auth/validation";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";

export async function POST(request: Request) {
  await ensureBootstrapAdmin();

  const parsed = await parseJsonBody(request, adminLoginSchema);

  if (!parsed.ok) {
    return parsed.response;
  }

  const user = await prisma.adminUser.findUnique({
    where: {
      email: parsed.data.email,
    },
  });

  if (!user || !user.isActive) {
    return apiError("UNAUTHORIZED", "Invalid email or password.", {
      status: 401,
    });
  }

  const passwordIsValid = await verifyPassword(
    parsed.data.password,
    user.passwordHash,
  );

  if (!passwordIsValid) {
    return apiError("UNAUTHORIZED", "Invalid email or password.", {
      status: 401,
    });
  }

  await createAdminSession(user.id);

  await prisma.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  return apiSuccess(toAdminSessionDto(user), {
    message: "Login successful.",
  });
}
