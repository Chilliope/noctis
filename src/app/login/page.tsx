"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    const saved = window.localStorage.getItem("noctis-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initial = saved === "dark" || saved === "light" ? saved : preferred;
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("noctis-theme", next);
    setTheme(next);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        throw new Error(response.status === 404 ? "Login service is unavailable. Restart the development server and try again." : `Unexpected server response (HTTP ${response.status}).`);
      }
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message ?? "Unable to sign in.");
      router.replace("/overview");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12" style={{ background: "var(--background)", color: "var(--foreground)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 12% 8%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 38%), radial-gradient(ellipse at 90% 90%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 35%)" }} />
      <button onClick={toggleTheme} className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--muted)" }} aria-label="Toggle theme">{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border shadow-2xl lg:grid-cols-[1.05fr_.95fr]" style={{ borderColor: "var(--border)", background: "var(--surface)", boxShadow: "var(--shadow)" }}>
        <section className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden p-12 lg:flex" style={{ background: "linear-gradient(145deg, color-mix(in srgb, var(--accent) 17%, var(--surface)), var(--surface) 58%)" }}>
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--accent) 20%, transparent)" }} />
          <div className="absolute -right-10 top-34 h-52 w-52 rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--accent) 24%, transparent)" }} />
          <div className="relative flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold" style={{ background: "var(--accent)", color: "var(--accent-contrast)" }}>N.</span><div><p className="text-sm font-semibold tracking-[.22em]">NOCTIS</p><p className="mt-1 text-[9px] tracking-[.2em]" style={{ color: "var(--muted)" }}>THE SILENT FORGE</p></div></div>
          <div className="relative max-w-sm"><p className="eyebrow">Arc I · Reclamation of Intellect</p><h1 className="mt-5 text-5xl font-semibold leading-[1.12] tracking-tight">Build a mind that can build anything.</h1><p className="mt-5 text-sm leading-7" style={{ color: "var(--muted)" }}>A quiet space to study deeply, practice deliberately, and turn curiosity into capability.</p></div>
          <div className="relative flex items-center justify-between text-xs" style={{ color: "var(--subtle)" }}><span>Per aspera ad astra.</span><span>EST. FOR YOUR OWN PACE</span></div>
        </section>
        <section className="flex min-h-[620px] flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-12 lg:hidden"><p className="text-sm font-semibold tracking-[.22em]">NOCTIS</p><p className="eyebrow mt-2">The Silent Forge</p></div>
          <div className="mb-8"><p className="eyebrow">Private learning space</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back.</h2><p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>Sign in and continue where your curiosity left off.</p></div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block"><span className="mb-2 block text-xs font-medium" style={{ color: "var(--muted)" }}>Username</span><input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required maxLength={40} className="field" placeholder="Your username" /></label>
            <label className="block"><span className="mb-2 block text-xs font-medium" style={{ color: "var(--muted)" }}>Password</span><div className="relative"><input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required className="field pr-12" placeholder="Your password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--subtle)" }} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            {error && <p role="alert" className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "color-mix(in srgb, var(--danger) 45%, transparent)", color: "var(--danger)", background: "color-mix(in srgb, var(--danger) 8%, transparent)" }}>{error}</p>}
            <button disabled={loading} className="accent-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60">{loading ? "Authenticating..." : "Enter NOCTIS"}{!loading && <ArrowUpRight size={16} />}</button>
          </form>
          <div className="mt-9 border-t pt-6" style={{ borderColor: "var(--border)" }}><p className="text-[10px] leading-5 tracking-[.12em]" style={{ color: "var(--subtle)" }}>COMPREHENSION OVER COMPLETION <span className="px-2">·</span> INDEPENDENCE OVER CONVENIENCE</p></div>
        </section>
      </div>
    </main>
  );
}
