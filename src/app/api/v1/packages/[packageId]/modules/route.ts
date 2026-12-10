import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { failure, success } from "@/lib/response";

function makeSlug(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
}

export const runtime = "nodejs";

export async function POST(request: NextRequest, { params }: { params: Promise<{ packageId: string }> }) {
  const user = await getSessionUser();
  if (!user) return failure("Unauthenticated.", 401);
  const { packageId } = await params;
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const objectives = Array.isArray(body?.objectives) ? body.objectives.filter((v): v is string => typeof v === "string").map(v=>v.trim()).filter(Boolean).slice(0,20) : [];
  if (!title || title.length>180 || !description || !objectives.length) return failure("Title, description, and at least one objective are required.",400);
  const parent = await prisma.package.findUnique({where:{id:packageId},select:{id:true}});
  if(!parent) return failure("Package not found.",404);
  const slug=makeSlug(title);
  if(!slug) return failure("The module title must contain letters or numbers.",400);
  if(await prisma.module.findUnique({where:{packageId_slug:{packageId,slug}},select:{id:true}})) return failure("A module with this title already exists in the package.",409);
  const module=await prisma.module.create({data:{packageId,title,slug,description,objectives,sortOrder:await prisma.module.count({where:{packageId}})+1,estimatedMinutes:60}});
  return success({module},"Module created.",201);
}
