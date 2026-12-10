import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const [totalLessons, completedLessons, inProgress, recent] = await Promise.all([
    prisma.lesson.count(),
    prisma.lessonProgress.count({ where: { userId: user.id, status: "completed" } }),
    prisma.lessonProgress.count({ where: { userId: user.id, status: "in_progress" } }),
    prisma.lessonProgress.findMany({ where: { userId: user.id }, include: { lesson: { include: { module: { include: { package: true } } } } }, orderBy: { lastAccessedAt: "desc" }, take: 8 }),
  ]);
  return success({ totalLessons, completedLessons, inProgress, percent: totalLessons ? Math.round(completedLessons/totalLessons*100) : 0, recent });
}
