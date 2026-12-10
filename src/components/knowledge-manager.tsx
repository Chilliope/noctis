"use client";

import { FormEvent, useState } from "react";
import { BookOpen, Plus, Search, Tag, Trash2 } from "lucide-react";

type Note = { id:string; title:string; content:string; updatedAt:string; tags:{tag:{name:string}}[] };

export function KnowledgeManager({ initialNotes }: { initialNotes: Note[] }) {
  const [notes,setNotes]=useState(initialNotes);
  const [title,setTitle]=useState("");
  const [content,setContent]=useState("");
  const [tags,setTags]=useState("");
  const [query,setQuery]=useState("");
  const [error,setError]=useState("");
  const [saving,setSaving]=useState(false);

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setSaving(true);
    try {
      const response=await fetch("/api/v1/knowledge",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title,content,tags:tags.split(",").map(t=>t.trim()).filter(Boolean)})});
      const payload=await response.json();
      if(!response.ok) throw new Error(payload.message??"Could not save note.");
      setNotes(current=>[ {...payload.data.note,updatedAt:new Date().toISOString()},...current ]);
      setTitle("");setContent("");setTags("");
    } catch(e) {setError(e instanceof Error?e.message:"Something went wrong.");}
    finally{setSaving(false);}
  }

  async function remove(id:string) {
    if(!window.confirm("Delete this note?")) return;
    const response=await fetch(`/api/v1/knowledge/${id}`,{method:"DELETE"});
    const payload=await response.json();
    if(!response.ok){setError(payload.message??"Could not delete note.");return;}
    setNotes(current=>current.filter(note=>note.id!==id));
  }

  const filtered=notes.filter(note=>`${note.title} ${note.content} ${note.tags.map(t=>t.tag.name).join(" ")}`.toLowerCase().includes(query.toLowerCase()));

  return <div className="grid gap-6 xl:grid-cols-[.85fr_1.15fr]">
    <form onSubmit={submit} className="surface h-fit rounded-2xl p-5 md:p-6">
      <div className="mb-5 flex items-center gap-2"><span className="rounded-xl p-2" style={{background:"color-mix(in srgb,var(--accent) 13%,transparent)",color:"var(--accent)"}}><Plus size={17}/></span><div><h2 className="font-semibold">Capture a thought</h2><p className="text-xs text-muted">Keep useful ideas close.</p></div></div>
      <label className="mb-2 block text-xs text-muted">Title</label><input required maxLength={200} value={title} onChange={e=>setTitle(e.target.value)} className="field mb-4" placeholder="A concept worth remembering"/>
      <label className="mb-2 block text-xs text-muted">Note</label><textarea required rows={8} value={content} onChange={e=>setContent(e.target.value)} className="field mb-4 resize-y" placeholder="Write your explanation in your own words..."/>
      <label className="mb-2 block text-xs text-muted">Tags <span className="text-subtle">(comma separated)</span></label><input value={tags} onChange={e=>setTags(e.target.value)} className="field" placeholder="javascript, concept, reference"/>
      {error&&<p className="mt-3 text-sm" style={{color:"var(--danger)"}}>{error}</p>}
      <button disabled={saving} className="accent-button mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-60">{saving?"Saving...":"Save to knowledge base"}</button>
    </form>
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="eyebrow">Personal archive</p><h2 className="mt-1 text-xl font-semibold">Your notes <span className="text-sm font-normal text-muted">({notes.length})</span></h2></div><div className="relative sm:w-64"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-subtle"/><input value={query} onChange={e=>setQuery(e.target.value)} className="field pl-9" placeholder="Search notes..."/></div></div>
      {filtered.length?filtered.map(note=><article key={note.id} className="surface rounded-2xl p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold">{note.title}</h3><p className="mt-1 text-[11px] text-subtle">{new Date(note.updatedAt).toLocaleDateString()}</p></div><button onClick={()=>remove(note.id)} aria-label="Delete note" className="rounded-lg p-2 text-subtle hover:opacity-70"><Trash2 size={15}/></button></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted">{note.content}</p>{note.tags.length>0&&<div className="mt-4 flex flex-wrap gap-2">{note.tags.map((t,i)=><span key={i} className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px]" style={{background:"var(--surface-soft)",color:"var(--muted)"}}><Tag size={10}/>{t.tag.name}</span>)}</div>}</article>):<div className="surface rounded-2xl p-10 text-center"><BookOpen className="mx-auto" style={{color:"var(--accent)"}}/><p className="mt-3 text-sm text-muted">{query?"No notes match your search.":"No notes saved yet. Start collecting what you learn."}</p></div>}
    </section>
  </div>;
}
