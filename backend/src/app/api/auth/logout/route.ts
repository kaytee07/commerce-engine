import { deleteCurrentAdminSession } from "@/lib/auth/session";
import { apiSuccess } from "@/lib/api/response";

export async function POST() {
  await deleteCurrentAdminSession();

  return apiSuccess(
    {
      loggedOut: true,
    },
    {
      message: "Logout successful.",
    },
  );
}
