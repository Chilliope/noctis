"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Brain, ChartNoAxesCombined, Compass, LayoutDashboard, NotebookPen, Package, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/packages", label: "Packages", icon: Package },
  { href: "/learning-path", label: "Learning Path", icon: Compass },
  { href: "/knowledge", label: "Knowledge Base", icon: Brain },
  { href: "/journal", label: "Learning Journal", icon: NotebookPen },
  { href: "/progress", label: "Progress", icon: ChartNoAxesCombined },
];

export function AppShell({ children, user }: { children: React.ReactNode; user: { name: string; username: string } }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function logout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  const sidebar = (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-zinc-800 bg-[#111113]">
      <div className="border-b border-zinc-800 px-6 py-6">
        <p className="text-xl font-semibold tracking-[.2em]">NOCTIS</p>
        <p className="mt-1 text-[10px] tracking-[.16em] text-[#d4a853]">PER ASPERA AD ASTRA</p>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-[10px] uppercase tracking-[.2em] text-zinc-600">Workspace</p>
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/overview" && pathname.startsWith(href));
          return <Link key={href} href={href} onClick={() => setDrawerOpen(false)} className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${active ? "bg-[#d4a853]/10 text-[#e5c27f]" : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"}`}><Icon size={17} strokeWidth={1.7} />{label}</Link>;
        })}
      </nav>
      <div className="border-t border-zinc-800 p-4">
        <Link href="/settings" className="mb-3 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-zinc-500 hover:text-zinc-200"><Settings size={16} />Settings</Link>
        <div className="flex items-center justify-between gap-2 px-2">
          <div className="min-w-0"><p className="truncate text-sm text-zinc-200">{user.name}</p><p className="truncate text-xs text-zinc-600">@{user.username}</p></div>
          <button onClick={logout} aria-label="Log out" className="rounded p-2 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"><LogOut size={16} /></button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">{sidebar}</div>
      {drawerOpen && <div className="fixed inset-0 z-40 bg-black/70 lg:hidden" onClick={() => setDrawerOpen(false)}><div className="h-full w-72" onClick={(event) => event.stopPropagation()}>{sidebar}</div></div>}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-zinc-800 bg-[#09090b]/90 px-5 backdrop-blur lg:hidden">
        <span className="font-semibold tracking-[.2em]">NOCTIS</span>
        <button onClick={() => setDrawerOpen(!drawerOpen)} aria-label="Toggle navigation" className="text-zinc-300">{drawerOpen ? <X /> : <Menu />}</button>
      </header>
      <main className="min-h-screen lg:pl-64"><div className="mx-auto max-w-7xl px-5 py-8 md:px-8 lg:py-10">{children}</div></main>
    </div>
  );
}
