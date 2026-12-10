import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ModuleCreator } from "@/components/module-creator";
import { LessonCreator } from "@/components/lesson-creator";

export const dynamic = "force-dynamic";

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await prisma.package.findUnique({
    where: { slug },
    include: { category: true, modules: { orderBy: { sortOrder: "asc" }, include: { lessons: { orderBy: { sortOrder: "asc" } } } } },
  });
  if (!item) notFound();

  return <div className="mx-auto max-w-4xl space-y-8">
    <Link href="/packages" className="inline-flex items-center gap-2 text-sm text-muted hover:opacity-70"><ArrowLeft size={15}/>All packages</Link>
    <header className="surface rounded-2xl p-7 md:p-9"><p className="eyebrow">{item.category?.name ?? "Learning package"} · {item.level}</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">{item.title}</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{item.description}</p><div className="mt-6 flex gap-5 text-xs text-muted"><span className="flex items-center gap-2"><BookOpen size={14}/>{item.modules.length} modules</span><span className="flex items-center gap-2"><Clock3 size={14}/>{item.estimatedMinutes} minutes estimated</span></div></header>
    <section className="space-y-4"><div className="flex items-end justify-between gap-3"><div><p className="eyebrow">The curriculum</p><h2 className="mt-2 text-xl font-semibold">Modules and lessons</h2></div><ModuleCreator packageId={item.id}/></div>
      {item.modules.map((module,index)=><article key={module.id} className="surface rounded-2xl p-5 md:p-6"><div className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold" style={{background:"var(--surface-soft)",color:"var(--accent)"}}>{String(index+1).padStart(2,"0")}</span><div className="min-w-0 flex-1"><h3 className="font-semibold">{module.title}</h3><p className="mt-1 text-sm leading-6 text-muted">{module.description}</p><div className="mt-4 space-y-2">{module.lessons.map(lesson=><Link key={lesson.id} href={`/learn/${lesson.id}`} className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm transition hover:opacity-75" style={{background:"var(--surface-soft)"}}><span className="flex min-w-0 items-center gap-2"><CheckCircle2 size={15} style={{color:"var(--subtle)"}}/><span className="truncate">{lesson.title}</span></span><span className="flex shrink-0 items-center gap-2 text-xs text-muted">{lesson.estimatedMinutes} min <ArrowUpRight size={14}/></span></Link>)}</div><LessonCreator moduleId={module.id}/></div></div></article>)}
      {!item.modules.length&&<div className="surface rounded-2xl p-8 text-center text-sm text-muted">No modules yet. Add the first module to structure this package.</div>}
    </section>
  </div>;
}
