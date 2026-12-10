import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";
import { verifyPassword } from "@/lib/password";
import { failure, success } from "@/lib/response";
import { loginSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return failure("Username and password are required.", 400);
    }

    const { username, password } = parsed.data;
    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true, username: true, name: true, passwordHash: true },
    });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return failure("Username or password is incorrect.", 401);
    }

    await createSession(user.id);

    return success(
      { user: { id: user.id, username: user.username, name: user.name } },
      "Signed in successfully.",
    );
  } catch (error) {
    console.error("[auth/login]", error);
    return failure("Unable to sign in right now. Please try again.", 500);
  }
}
