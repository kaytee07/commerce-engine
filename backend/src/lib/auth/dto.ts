import type { AdminRole } from "@/generated/prisma/enums";

export type AdminSessionDto = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
};

export function toAdminSessionDto(input: {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}): AdminSessionDto {
  return {
    id: input.id,
    email: input.email,
    name: input.name,
    role: input.role,
  };
}
