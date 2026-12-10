import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { KnowledgeManager } from "@/components/knowledge-manager";

export const dynamic="force-dynamic";

export default async function KnowledgePage(){
 const user=await requireUser();
 const notes=await prisma.knowledgeNote.findMany({where:{userId:user.id},include:{tags:{include:{tag:true}}},orderBy:{updatedAt:"desc"}});
 return <div className="space-y-8"><header><p className="eyebrow">Keep what matters</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Knowledge base</h1><p className="mt-2 text-sm text-muted">A personal reference library built from your own explanations, notes, and discoveries.</p></header><KnowledgeManager initialNotes={notes.map(n=>({...n,updatedAt:n.updatedAt.toISOString()}))}/></div>;
}
