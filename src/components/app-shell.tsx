"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, Brain, ChartNoAxesCombined, Compass, LayoutDashboard,
  NotebookPen, Package, Settings, LogOut, Menu, X, Sparkles,
} from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/packages", label: "Packages", icon: Package },
  { href: "/learning-path", label: "Learning path", icon: Compass },
  { href: "/knowledge", label: "Knowledge base", icon: Brain },
  { href: "/journal", label: "Learning journal", icon: NotebookPen },
  { href: "/progress", label: "Progress", icon: ChartNoAxesCombined },
];

export function AppShell({ children, user }: { children: React.ReactNode; user: { name: string; username: string } }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function logout() {
    try { await fetch("/api/v1/auth/logout", { method: "POST" }); }
    finally { window.location.href = "/login"; }
  }

  const sidebar = (
    <aside className="flex h-full w-[268px] shrink-0 flex-col" style={{ background: "var(--surface)", borderRight: "1px solid var(--border)" }}>
      <div className="px-6 pb-7 pt-7">
        <Link href="/overview" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold tracking-widest" style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent)" }}>N.</span>
          <span><span className="block text-[15px] font-semibold tracking-[.2em]">NOCTIS</span><span className="mt-1 block text-[9px] tracking-[.19em]" style={{ color: "var(--subtle)" }}>THE SILENT FORGE</span></span>
        </Link>
      </div>
      <div className="px-4">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.18em]" style={{ color: "var(--subtle)" }}>Workspace</p>
        <nav className="space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/overview" && pathname.startsWith(href));
            return <Link key={href} href={href} onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition" style={{ background: active ? "color-mix(in srgb, var(--accent) 13%, transparent)" : "transparent", color: active ? "var(--accent)" : "var(--muted)" }}><Icon size={17} strokeWidth={1.8} />{label}{active && <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />}</Link>;
          })}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <div className="mb-4 rounded-xl p-4" style={{ background: "var(--surface-soft)" }}>
          <div className="mb-2 flex items-center gap-2"><Sparkles size={14} style={{ color: "var(--accent)" }} /><span className="text-[11px] font-semibold">A quiet reminder</span></div>
          <p className="text-xs leading-5" style={{ color: "var(--muted)" }}>Comprehension over completion. Make the knowledge yours.</p>
          <p className="mt-2 text-[10px] italic" style={{ color: "var(--subtle)" }}>Per aspera ad astra.</p>
        </div>
        <Link href="/settings" onClick={() => setDrawerOpen(false)} className="mb-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px]" style={{ color: pathname.startsWith("/settings") ? "var(--accent)" : "var(--muted)" }}><Settings size={17} />Settings</Link>
        <div className="flex items-center gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold" style={{ background: "var(--surface-soft)", color: "var(--accent)" }}>{user.name.slice(0,1).toUpperCase()}</div>
          <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{user.name}</p><p className="truncate text-[11px]" style={{ color: "var(--subtle)" }}>@{user.username}</p></div>
          <button onClick={logout} aria-label="Log out" title="Log out" className="rounded-lg p-2 transition hover:opacity-70" style={{ color: "var(--muted)" }}><LogOut size={16} /></button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)" }}>
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">{sidebar}</div>
      {drawerOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setDrawerOpen(false)}><div className="h-full w-[268px]" onClick={(event) => event.stopPropagation()}>{sidebar}</div></div>}
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b px-5 backdrop-blur-xl lg:hidden" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--background) 88%, transparent)" }}>
        <button onClick={() => setDrawerOpen(!drawerOpen)} aria-label="Toggle navigation" style={{ color: "var(--muted)" }}>{drawerOpen ? <X /> : <Menu />}</button>
        <span className="text-sm font-semibold tracking-[.2em]">NOCTIS</span><ThemeToggle />
      </header>
      <div className="hidden h-[68px] items-center justify-end gap-3 border-b px-8 lg:flex" style={{ borderColor: "var(--border)" }}>
        <span className="mr-1 text-xs" style={{ color: "var(--subtle)" }}>A personal space for deliberate learning</span><ThemeToggle />
      </div>
      <main className="min-h-[calc(100vh-68px)] lg:pl-[268px]"><div className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 lg:px-10 lg:py-10">{children}</div></main>
    </div>
  );
}
