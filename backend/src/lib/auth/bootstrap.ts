import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth/password";

export async function ensureBootstrapAdmin() {
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  const name = process.env.BOOTSTRAP_ADMIN_NAME?.trim() || "Admin User";

  if (!email || !password) {
    return null;
  }

  const existing = await prisma.adminUser.findUnique({
    where: { email },
  });

  if (existing) {
    return existing;
  }

  return prisma.adminUser.create({
    data: {
      email,
      name,
      passwordHash: await hashPassword(password),
    },
  });
}
