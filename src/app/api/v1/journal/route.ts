import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const entries = await prisma.journalEntry.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return success({ entries });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const learnedToday = typeof body?.learnedToday === "string" ? body.learnedToday.trim() : "";
  if (!title || title.length>180 || !learnedToday) return failure("Title and today's learning are required.", 400);
  const optional = (key: string) => {
    const value = body?.[key];
    return typeof value === "string" && value.trim() ? value.trim().slice(0, 10000) : null;
  };
  const entry = await prisma.journalEntry.create({ data: {
    userId: user.id, title, learnedToday: learnedToday.slice(0,10000),
    understood: optional("understood"), unclear: optional("unclear"),
    difficulties: optional("difficulties"), insights: optional("insights"), nextPlan: optional("nextPlan"),
  }});
  return success({ entry }, "Journal entry saved.", 201);
}
