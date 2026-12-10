import { BookOpen, Brain, NotebookPen, Target } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const user = await requireUser();

  const [packageCount, moduleCount, lessonCount, completedCount] = await Promise.all([
    prisma.package.count({ where: { status: "active" } }),
    prisma.module.count(),
    prisma.lesson.count(),
    prisma.lessonProgress.count({ where: { userId: user.id, status: "completed" } }),
  ]);

  const stats = [
    { label: "Active packages", value: packageCount, icon: BookOpen },
    { label: "Learning modules", value: moduleCount, icon: Target },
    { label: "Available lessons", value: lessonCount, icon: Brain },
    { label: "Lessons completed", value: completedCount, icon: NotebookPen },
  ];

  return (
    <div className="space-y-8">
      <section className="border-b border-zinc-800 pb-8">
        <p className="text-xs uppercase tracking-[.25em] text-[#d4a853]">The Silent Forge · Overview</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back, {user.name}.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
          Progress is built through deliberate practice. Return to your learning path and keep moving forward.
        </p>
        <p className="mt-5 text-xs italic text-zinc-600">Per aspera ad astra.</p>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-zinc-200">Your workspace</h2>
          <span className="text-xs text-zinc-600">Learning at your own pace</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <article key={label} className="rounded-lg border border-zinc-800 bg-[#111113] p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500">{label}</p>
                <Icon size={17} className="text-[#d4a853]" strokeWidth={1.6} />
              </div>
              <p className="mt-4 text-3xl font-semibold tabular-nums">{value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-zinc-800 bg-[#111113] p-6">
        <p className="text-xs uppercase tracking-[.2em] text-zinc-500">A principle to remember</p>
        <h2 className="mt-3 text-xl font-medium">Comprehension over Completion.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
          Do not rush through a lesson just to mark it complete. Take the time to understand the idea, experiment with it, and make the knowledge your own.
        </p>
      </section>
    </div>
  );
}
