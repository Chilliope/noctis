import { Settings2, ShieldCheck, SunMoon, UserRound } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export const dynamic="force-dynamic";

export default async function SettingsPage(){
 const user=await requireUser();
 return <div className="mx-auto max-w-3xl space-y-8"><header><p className="eyebrow">Make this space yours</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Settings</h1><p className="mt-2 text-sm text-muted">A few preferences for your personal learning environment.</p></header>
 <section className="surface rounded-2xl p-6"><div className="mb-5 flex items-center gap-3"><UserRound size={18} style={{color:"var(--accent)"}}/><h2 className="font-semibold">Account</h2></div><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl p-4" style={{background:"var(--surface-soft)"}}><p className="text-xs text-muted">Display name</p><p className="mt-2 font-medium">{user.name}</p></div><div className="rounded-xl p-4" style={{background:"var(--surface-soft)"}}><p className="text-xs text-muted">Username</p><p className="mt-2 font-medium">@{user.username}</p></div></div></section>
 <section className="surface flex items-center justify-between gap-4 rounded-2xl p-6"><div className="flex items-center gap-3"><SunMoon size={19} style={{color:"var(--accent)"}}/><div><h2 className="font-semibold">Appearance</h2><p className="mt-1 text-xs text-muted">Switch between dark and light themes. Your choice is saved on this device.</p></div></div><ThemeToggle/></section>
 <section className="surface rounded-2xl p-6"><div className="flex items-center gap-3"><ShieldCheck size={19} style={{color:"var(--accent)"}}/><h2 className="font-semibold">Privacy and security</h2></div><p className="mt-3 text-sm leading-6 text-muted">NOCTIS is designed as a private learning space. Your session uses an HTTP-only cookie, and passwords are stored as bcrypt hashes rather than plain text.</p></section>
 <p className="flex items-center gap-2 text-xs text-subtle"><Settings2 size={14}/>NOCTIS · The Silent Forge</p>
 </div>;
}
