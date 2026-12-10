import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function POST(request: NextRequest, { params }: { params: Promise<{ lessonId: string }> }) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, select: { id: true } });
  if (!lesson) return failure("Lesson not found.", 404);

  const body = await request.json().catch(() => ({})) as { reflection?: unknown };
  const reflection = typeof body.reflection === "string" ? body.reflection.trim().slice(0, 3000) : null;
  const now = new Date();
  const progress = await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    create: { userId: user.id, lessonId, status: "completed", startedAt: now, completedAt: now, lastAccessedAt: now, reflection },
    update: { status: "completed", completedAt: now, lastAccessedAt: now, ...(reflection ? { reflection } : {}) },
  });
  return success({ progress }, "Lesson marked as completed.");
}
