import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { JournalManager } from "@/components/journal-manager";

export const dynamic="force-dynamic";

export default async function JournalPage(){
 const user=await requireUser();
 const entries=await prisma.journalEntry.findMany({where:{userId:user.id},orderBy:{createdAt:"desc"}});
 return <div className="space-y-8"><header><p className="eyebrow">Think it through</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Learning journal</h1><p className="mt-2 text-sm text-muted">A record of questions, breakthroughs, friction, and the next step.</p></header><JournalManager initialEntries={entries.map(e=>({...e,createdAt:e.createdAt.toISOString()}))}/></div>;
}
