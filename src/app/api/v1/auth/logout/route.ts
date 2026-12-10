import { deleteSession } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function POST() {
  try {
    await deleteSession();
    return success(null, "Signed out successfully.");
  } catch (error) {
    console.error("[auth/logout]", error);
    return failure("Unable to sign out right now.", 500);
  }
}
