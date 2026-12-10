import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock3 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { LessonCompletion } from "@/components/lesson-completion";

type Section = { heading?: string; body?: string; code?: string; language?: string };
export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const user = await requireUser();
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { module: { include: { package: true } }, progress: { where: { userId: user.id } } } });
  if (!lesson) notFound();
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    create: { userId: user.id, lessonId, status: "in_progress", startedAt: new Date(), lastAccessedAt: new Date() },
    update: { status: lesson.progress[0]?.status === "completed" ? "completed" : "in_progress", lastAccessedAt: new Date() },
  });
  const content = lesson.content as { sections?: Section[] };
  const objectives = Array.isArray(lesson.objectives) ? lesson.objectives as string[] : [];

  return <div className="mx-auto max-w-3xl space-y-8">
    <Link href={`/packages/${lesson.module.package.slug}`} className="inline-flex items-center gap-2 text-sm text-muted hover:opacity-70"><ArrowLeft size={15}/>Back to {lesson.module.title}</Link>
    <header className="border-b pb-7" style={{borderColor:"var(--border)"}}><p className="eyebrow">{lesson.module.package.title} / {lesson.module.title}</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">{lesson.title}</h1><p className="mt-3 text-sm leading-7 text-muted">{lesson.summary}</p><div className="mt-5 flex items-center gap-4 text-xs text-muted"><span className="flex items-center gap-2"><Clock3 size={14}/>{lesson.estimatedMinutes} min</span><span className="flex items-center gap-2"><BookOpen size={14}/>Lesson</span></div></header>
    {objectives.length>0 && <section className="surface rounded-2xl p-5"><h2 className="text-sm font-semibold">Learning objectives</h2><ul className="mt-3 space-y-2">{objectives.map((o,i)=><li key={i} className="flex gap-2 text-sm text-muted"><span style={{color:"var(--accent)"}}>—</span>{o}</li>)}</ul></section>}
    <article className="space-y-7">{(content.sections ?? []).map((section,index)=><section key={index} className="space-y-3"><h2 className="text-xl font-semibold">{section.heading}</h2>{section.body && <p className="text-sm leading-7 text-muted">{section.body}</p>}{section.code && <div className="overflow-hidden rounded-2xl border" style={{borderColor:"var(--border)",background:"var(--surface)"}}><div className="flex items-center justify-between border-b px-4 py-2.5" style={{borderColor:"var(--border)"}}><span className="text-[10px] font-semibold uppercase tracking-widest text-muted">{section.language ?? "code"}</span><span className="flex gap-1"><i className="h-2 w-2 rounded-full bg-red-400/70"/><i className="h-2 w-2 rounded-full bg-amber-400/70"/><i className="h-2 w-2 rounded-full bg-emerald-400/70"/></span></div><pre className="overflow-x-auto p-5 text-[13px] leading-6" style={{color:"var(--foreground)"}}><code>{section.code}</code></pre></div>}</section>)}</article>
    <LessonCompletion lessonId={lesson.id} initialCompleted={lesson.progress[0]?.status==="completed"}/>
  </div>;
}
