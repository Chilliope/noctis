import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

function makeSlug(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ moduleId: string }> }) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const { moduleId } = await params;
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const summary = typeof body?.summary === "string" ? body.summary.trim() : "";
  const sectionText = typeof body?.body === "string" ? body.body.trim() : "";
  const code = typeof body?.code === "string" ? body.code : "";
  const language = typeof body?.language === "string" ? body.language : "text";
  const minutes = Number(body?.estimatedMinutes ?? 15);
  if (!title || title.length > 180 || !summary || !sectionText) return failure("Title, summary, and lesson content are required.", 400);
  const module = await prisma.module.findUnique({ where: { id: moduleId }, select: { id: true, objectives: true } });
  if (!module) return failure("Module not found.", 404);
  const slug = makeSlug(title);
  if (!slug) return failure("The lesson title must contain letters or numbers.", 400);
  if (await prisma.lesson.findUnique({ where: { moduleId_slug: { moduleId, slug } }, select: { id: true } })) return failure("A lesson with this title already exists in the module.", 409);
  const lesson = await prisma.lesson.create({
    data: {
      moduleId, title, slug, summary,
      objectives: Array.isArray(module.objectives) ? module.objectives : [],
      content: { sections: [{ heading: title, body: sectionText, ...(code ? { code, language } : {}) }] },
      estimatedMinutes: Number.isFinite(minutes) ? Math.max(1, Math.min(1000, Math.round(minutes))) : 15,
      sortOrder: await prisma.lesson.count({ where: { moduleId } }) + 1,
    },
  });
  return success({ lesson }, "Lesson created.", 201);
}
