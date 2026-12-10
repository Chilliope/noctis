import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3, Layers3 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PackageCreator } from "@/components/package-creator";

export const dynamic = "force-dynamic";

export default async function PackagesPage() {
  const packages = await prisma.package.findMany({
    where: { status: { not: "archived" } },
    include: { category: true, _count: { select: { modules: true } }, modules: { select: { _count: { select: { lessons: true } } } } },
    orderBy: { sortOrder: "asc" },
  });

  return <div className="space-y-8">
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Your curriculum</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Learning packages</h1><p className="mt-2 text-sm text-muted">Structured collections that turn broad subjects into focused learning paths.</p></div><PackageCreator/></header>
    {packages.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {packages.map((item, index) => {
        const lessonCount = item.modules.reduce((sum, module) => sum + module._count.lessons, 0);
        return <Link key={item.id} href={`/packages/${item.slug}`} className="surface card-hover group rounded-2xl p-6">
          <div className="mb-8 flex items-start justify-between"><span className="rounded-xl p-3" style={{ background: "color-mix(in srgb, var(--accent) 13%, transparent)", color: "var(--accent)" }}><BookOpen size={20}/></span><span className="text-xs" style={{color:"var(--subtle)"}}>PACKAGE {String(index+1).padStart(2,"0")}</span></div>
          <p className="eyebrow">{item.category?.name ?? item.level}</p><h2 className="mt-2 text-xl font-semibold">{item.title}</h2><p className="mt-3 min-h-12 text-sm leading-6 text-muted">{item.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t pt-4 text-xs text-muted" style={{borderColor:"var(--border)"}}><span className="flex items-center gap-1.5"><Layers3 size={14}/>{item._count.modules} modules</span><span className="flex items-center gap-1.5"><BookOpen size={14}/>{lessonCount} lessons</span><span className="flex items-center gap-1.5"><Clock3 size={14}/>{item.estimatedMinutes} min</span><ArrowUpRight size={16} className="ml-auto transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{color:"var(--accent)"}}/></div>
        </Link>;
      })}
    </div> : <div className="surface rounded-2xl px-6 py-16 text-center"><BookOpen className="mx-auto" size={28} style={{color:"var(--accent)"}}/><h2 className="mt-4 text-lg font-semibold">Your library is waiting</h2><p className="mt-2 text-sm text-muted">Create your first learning package or run the database seed.</p></div>}
  </div>;
}
