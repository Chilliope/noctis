"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
        throw new Error(
          response.status === 404
            ? "Login API route was not found. Please refresh the app and try again."
            : `Unexpected server response (HTTP ${response.status}).`,
        );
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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,168,83,.10), transparent 55%)" }} />
      <section className="relative w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-[#8b713f]/50 text-sm tracking-[.25em] text-[#d4a853]">N</div>
          <p className="text-xs tracking-[.35em] text-[#d4a853]">THE SILENT FORGE</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[.18em]">NOCTIS</h1>
          <p className="mt-3 text-sm italic text-zinc-500">Per aspera ad astra.</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#111113] p-7 shadow-2xl shadow-black/30">
          <div className="mb-7">
            <p className="text-xs uppercase tracking-[.2em] text-zinc-500">Private learning space</p>
            <h2 className="mt-2 text-xl font-medium">Welcome back.</h2>
            <p className="mt-1 text-sm text-zinc-500">Sign in to continue your work.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-xs text-zinc-400">Username</span>
              <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required maxLength={40} className="w-full rounded-md border border-zinc-800 bg-[#09090b] px-4 py-3 text-sm outline-none transition focus:border-[#9c7d43]" placeholder="Your username" />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs text-zinc-400">Password</span>
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required className="w-full rounded-md border border-zinc-800 bg-[#09090b] px-4 py-3 text-sm outline-none transition focus:border-[#9c7d43]" placeholder="Your password" />
            </label>
            {error && <p role="alert" className="rounded-md border border-red-900/60 bg-red-950/30 px-3 py-2 text-sm text-red-300">{error}</p>}
            <button disabled={loading} className="w-full rounded-md bg-[#d4a853] px-4 py-3 text-sm font-semibold text-[#17130b] transition hover:bg-[#e2bb72] disabled:cursor-wait disabled:opacity-60">{loading ? "Authenticating..." : "Enter NOCTIS"}</button>
          </form>
        </div>
        <p className="mt-7 text-center text-[10px] tracking-[.2em] text-zinc-600">COMPREHENSION OVER COMPLETION</p>
      </section>
    </main>
  );
}
