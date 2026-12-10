import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Circle, Clock3, Route } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LearningPathPage() {
  const user = await requireUser();
  const modules = await prisma.module.findMany({
    where: { package: { status: { not: "archived" } } },
    orderBy: [{ package: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    include: { package: true, lessons: { orderBy: { sortOrder: "asc" }, include: { progress: { where: { userId: user.id }, select: { status: true } } } } },
  });
  const allLessons = modules.flatMap(m=>m.lessons);
  const completed = allLessons.filter(l=>l.progress.some(p=>p.status==="completed")).length;
  const percent = allLessons.length ? Math.round(completed/allLessons.length*100) : 0;

  return <div className="mx-auto max-w-4xl space-y-8">
    <header><p className="eyebrow">Your route forward</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Learning path</h1><p className="mt-2 text-sm text-muted">A sequence of small, deliberate steps. Move at a pace that leaves room for understanding.</p></header>
    <section className="surface rounded-2xl p-6"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-medium">Overall journey</p><p className="mt-1 text-xs text-muted">{completed} of {allLessons.length} lessons completed</p></div><p className="text-3xl font-semibold tabular-nums" style={{color:"var(--accent)"}}>{percent}%</p></div><div className="mt-5 h-2 overflow-hidden rounded-full" style={{background:"var(--surface-soft)"}}><div className="h-full rounded-full transition-all" style={{width:`${percent}%`,background:"var(--accent)"}}/></div></section>
    {modules.length ? <div className="space-y-4">{modules.map((module,index)=><article key={module.id} className="surface rounded-2xl p-5 md:p-6"><div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{background:"color-mix(in srgb, var(--accent) 13%, transparent)",color:"var(--accent)"}}><Route size={18}/></span><div className="min-w-0 flex-1"><p className="eyebrow">Step {String(index+1).padStart(2,"0")} · {module.package.title}</p><h2 className="mt-1 text-lg font-semibold">{module.title}</h2><p className="mt-1 text-sm text-muted">{module.description}</p><div className="mt-4 space-y-2">{module.lessons.map(lesson=>{const done=lesson.progress.some(p=>p.status==="completed");return <Link key={lesson.id} href={`/learn/${lesson.id}`} className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm hover:opacity-75" style={{background:"var(--surface-soft)"}}><span className="flex items-center gap-2">{done?<CheckCircle2 size={16} style={{color:"var(--success)"}}/>:<Circle size={16} style={{color:"var(--subtle)"}}/>}{lesson.title}</span><span className="flex items-center gap-2 text-xs text-muted"><Clock3 size={13}/>{lesson.estimatedMinutes} min<ArrowUpRight size={14}/></span></Link>})}</div></div></div></article>)}</div> : <div className="surface rounded-2xl p-10 text-center text-sm text-muted">No learning path yet. Add a package and modules to get started.</div>}
  </div>;
}
