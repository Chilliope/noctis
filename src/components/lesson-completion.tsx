"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";

export function LessonCompletion({ lessonId, initialCompleted }: { lessonId: string; initialCompleted: boolean }) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [reflection, setReflection] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function markComplete() {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/v1/lessons/${lessonId}/complete`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reflection }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message ?? "Could not update progress.");
      setCompleted(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setLoading(false); }
  }

  return <section className="surface rounded-2xl p-6">
    <div className="flex items-center gap-2"><CheckCircle2 size={18} style={{color:completed?"var(--success)":"var(--accent)"}}/><h2 className="font-semibold">{completed ? "Lesson completed" : "Consolidate your understanding"}</h2></div>
    <p className="mt-2 text-sm text-muted">Write a short reflection if you want to capture what clicked or what remains unclear.</p>
    <textarea value={reflection} onChange={e=>setReflection(e.target.value)} rows={3} className="field mt-4 resize-y" placeholder="What did you understand from this lesson? (optional)"/>
    {error && <p role="alert" className="mt-3 text-sm" style={{color:"var(--danger)"}}>{error}</p>}
    <button onClick={markComplete} disabled={loading||completed} className="accent-button mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-60">{loading?<LoaderCircle size={16} className="animate-spin"/>:<CheckCircle2 size={16} />}{completed?"Completed":loading?"Saving...":"Mark as understood"}</button>
  </section>;
}
