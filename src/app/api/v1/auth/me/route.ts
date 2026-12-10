import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getSessionUser();

    if (!user) {
      return failure("Unauthenticated.", 401);
    }

    return success({ user });
  } catch (error) {
    console.error("[auth/me]", error);
    return failure("Unable to retrieve the current session.", 500);
  }
}
