import { getSessionUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const { id } = await params;
  const result = await prisma.knowledgeNote.deleteMany({ where: { id, userId: user.id } });
  if (!result.count) return failure("Note not found.", 404);
  return success(null, "Note deleted.");
}
