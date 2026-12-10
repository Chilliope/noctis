import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

export const runtime = "nodejs";

function makeSlug(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
}

export async function GET() {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const packages = await prisma.package.findMany({
    where: { status: { not: "archived" } },
    include: { category: true, modules: { orderBy: { sortOrder: "asc" }, include: { lessons: { orderBy: { sortOrder: "asc" } } } } },
    orderBy: { sortOrder: "asc" },
  });
  return success({ packages });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const level = typeof body?.level === "string" ? body.level : "beginner";
  const categoryName = typeof body?.category === "string" ? body.category.trim() : "";
  const estimatedMinutes = Number(body?.estimatedMinutes ?? 0);
  if (!title || title.length > 180 || !description || !["beginner", "intermediate", "advanced"].includes(level)) {
    return failure("Provide a valid title, description, and difficulty level.", 400);
  }
  const slug = makeSlug(title);
  if (!slug) return failure("The package title must contain letters or numbers.", 400);
  if (await prisma.package.findUnique({ where: { slug }, select: { id: true } })) {
    return failure("A package with this title already exists.", 409);
  }
  const category = categoryName ? await prisma.category.upsert({
    where: { slug: makeSlug(categoryName) },
    create: { name: categoryName.slice(0, 100), slug: makeSlug(categoryName).slice(0, 120) },
    update: {},
  }) : null;
  const item = await prisma.package.create({
    data: {
      title, slug, description, level, status: "active",
      sortOrder: await prisma.package.count() + 1,
      estimatedMinutes: Number.isFinite(estimatedMinutes) ? Math.max(0, Math.min(100000, Math.round(estimatedMinutes))) : 0,
      categoryId: category?.id ?? null,
    },
    include: { category: true, _count: { select: { modules: true } } },
  });
  return success({ package: item }, "Learning package created.", 201);
}
