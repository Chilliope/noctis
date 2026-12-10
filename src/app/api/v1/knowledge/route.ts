import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const notes = await prisma.knowledgeNote.findMany({
    where: { userId: user.id },
    include: { category: true, module: { select: { title: true } }, tags: { include: { tag: true } } },
    orderBy: { updatedAt: "desc" },
  });
  return success({ notes });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const body = await request.json().catch(() => null) as { title?: unknown; content?: unknown; tags?: unknown } | null;
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";
  const tags = Array.isArray(body?.tags)
    ? [...new Set(body.tags.filter((tag): tag is string => typeof tag === "string").map(tag => tag.trim().slice(0, 60)).filter(Boolean))].slice(0, 12)
    : [];
  if (!title || title.length>200 || !content) return failure("A title and note content are required.", 400);

  const note = await prisma.knowledgeNote.create({
    data: {
      userId: user.id, title, content,
      tags: { create: await Promise.all(tags.map(async name => ({ tag: { connectOrCreate: { where: { name }, create: { name } } } }))) },
    },
    include: { tags: { include: { tag: true } } },
  });
  return success({ note }, "Knowledge note created.", 201);
}
