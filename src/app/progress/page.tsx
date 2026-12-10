import Link from "next/link";
import { Activity, ArrowUpRight, CheckCircle2, Clock3, Target } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export const dynamic="force-dynamic";

export default async function ProgressPage(){
 const user=await requireUser();
 const [total,completed,inProgress,recent]=await Promise.all([
  prisma.lesson.count(),
  prisma.lessonProgress.count({where:{userId:user.id,status:"completed"}}),
  prisma.lessonProgress.count({where:{userId:user.id,status:"in_progress"}}),
  prisma.lessonProgress.findMany({where:{userId:user.id},include:{lesson:{include:{module:{include:{package:true}}}}},orderBy:{lastAccessedAt:"desc"},take:10})
 ]);
 const percent=total?Math.round(completed/total*100):0;
 const stats=[{label:"Lessons completed",value:completed,icon:CheckCircle2},{label:"In progress",value:inProgress,icon:Activity},{label:"Total lessons",value:total,icon:Target}];
 return <div className="space-y-8"><header><p className="eyebrow">Evidence of consistency</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Your progress</h1><p className="mt-2 text-sm text-muted">Measure what you understand, not how quickly you move.</p></header>
 <section className="surface rounded-2xl p-6 md:p-8"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-muted">Overall completion</p><p className="mt-2 text-5xl font-semibold tabular-nums">{percent}<span className="text-2xl text-muted">%</span></p><p className="mt-2 text-sm text-muted">{completed} of {total} lessons completed</p></div><div className="w-full max-w-sm"><div className="mb-2 flex justify-between text-xs text-muted"><span>Learning journey</span><span>{percent}%</span></div><div className="h-3 overflow-hidden rounded-full" style={{background:"var(--surface-soft)"}}><div className="h-full rounded-full" style={{width:`${percent}%`,background:"var(--accent)"}}/></div></div></div></section>
 <section className="grid gap-4 sm:grid-cols-3">{stats.map(({label,value,icon:Icon})=><article key={label} className="surface rounded-2xl p-5"><Icon size={18} style={{color:"var(--accent)"}}/><p className="mt-4 text-3xl font-semibold tabular-nums">{value}</p><p className="mt-1 text-xs text-muted">{label}</p></article>)}</section>
 <section className="space-y-4"><div><p className="eyebrow">Recent activity</p><h2 className="mt-1 text-xl font-semibold">Continue your work</h2></div>{recent.length?recent.map(item=><Link key={item.id} href={`/learn/${item.lessonId}`} className="surface card-hover flex items-center justify-between gap-4 rounded-xl p-4"><div className="min-w-0"><p className="truncate text-sm font-semibold">{item.lesson.title}</p><p className="mt-1 truncate text-xs text-muted">{item.lesson.module.package.title} · {item.lesson.module.title}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-subtle"><Clock3 size={11}/>{new Date(item.lastAccessedAt).toLocaleString()}</p></div><span className="flex shrink-0 items-center gap-2 text-xs" style={{color:item.status==="completed"?"var(--success)":"var(--accent)"}}>{item.status==="completed"?"Completed":"In progress"}<ArrowUpRight size={14}/></span></Link>):<div className="surface rounded-2xl p-8 text-center text-sm text-muted">Your activity will appear here as you explore lessons.</div>}</section>
 </div>;
}
