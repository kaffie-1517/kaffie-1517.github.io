"use client";

import { useMemo, useState } from "react";
import { notes, type Note } from "@/content";
import { Glyph } from "../icons";
import { SearchBox, SideHeading, SideItem, Sidebar } from "./ui";

type Folder = "All" | Note["folder"];

const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", opts);

export function BlogApp() {
  const [folder, setFolder] = useState<Folder>("All");
  const [query, setQuery] = useState("");
  const [id, setId] = useState(notes[0].id);
  const [showList, setShowList] = useState(true); // narrow layouts: list or note

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => folder === "All" || n.folder === folder)
      .filter((n) => !q || `${n.title} ${n.body.join(" ")}`.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [folder, query]);

  const byYear = useMemo(() => {
    const groups = new Map<string, Note[]>();
    list.forEach((n) => groups.set(n.date.slice(0, 4), [...(groups.get(n.date.slice(0, 4)) ?? []), n]));
    return [...groups.entries()];
  }, [list]);

  const note = notes.find((n) => n.id === id) ?? notes[0];
  const count = (f: Folder) => (f === "All" ? notes.length : notes.filter((n) => n.folder === f).length);

  return (
    <div className="@container flex h-full text-zinc-100">
      <Sidebar className="w-52 @4xl:flex">
        <SideHeading>Writing</SideHeading>
        {(["All", "Blog", "Posts"] as Folder[]).map((f) => (
          <SideItem key={f} active={folder === f} onClick={() => setFolder(f)} icon={<Glyph.folder className="h-4 w-4" />} tint="text-[#ffcc00]" count={count(f)}>
            {f === "All" ? "All Notes" : f === "Blog" ? "Hashnode" : "LinkedIn"}
          </SideItem>
        ))}
      </Sidebar>

      <section className={`w-full shrink-0 flex-col border-r border-white/[0.08] px-3 pt-[var(--app-top)] @2xl:flex @2xl:w-72 @4xl:pt-4 ${showList ? "flex" : "hidden"}`}>
        <div className="mb-2 px-2">
          <p className="font-semibold">{folder === "All" ? "All Notes" : folder === "Blog" ? "Hashnode" : "LinkedIn"}</p>
          <p className="text-xs text-white/45">{list.length} notes</p>
        </div>
        <SearchBox value={query} onChange={setQuery} />
        <div className="flex-1 overflow-y-auto pb-6">
          {byYear.map(([year, items]) => (
            <div key={year}>
              <p className="border-b border-white/[0.08] px-2 pb-1 pt-3 text-[15px] font-bold">{year}</p>
              {items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => (setId(n.id), setShowList(false))}
                  className={`mt-1 w-full rounded-[10px] px-3 py-2.5 text-left ${n.id === id ? "bg-[#a07c00]/80" : "hover:bg-white/5"}`}
                >
                  <p className="truncate font-semibold">{n.title}</p>
                  <p className="truncate text-[13px] text-white/60">
                    {fmt(n.date, { day: "2-digit", month: "2-digit", year: "2-digit" })} &nbsp;{n.body[0]}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-white/45"><Glyph.folder className="h-3 w-3" /> {n.where}</p>
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>

      <article className={`relative min-w-0 flex-1 overflow-y-auto px-6 pb-10 pt-[var(--app-top)] @2xl:block @2xl:px-12 ${showList ? "hidden" : "block"}`}>
        <a href={note.url} target="_blank" rel="noreferrer" aria-label={`Open on ${note.where}`} className="absolute right-4 top-3.5 rounded-md px-2 py-1 text-[13px] text-white/60 hover:bg-white/10 hover:text-white">
          Open ↗
        </a>
        <button onClick={() => setShowList(true)} className="mb-4 text-sm text-[#ffcc00] @2xl:hidden">
          ‹ Notes
        </button>
        <p className="text-center text-[13px] text-white/45">{fmt(note.date, { day: "numeric", month: "long", year: "numeric" })}</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight">{note.title}</h1>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-white/80">
          {note.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <a href={note.url} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-[#ffcc00] px-5 py-2 text-[15px] font-semibold text-black hover:brightness-110">
            Read on {note.where} →
          </a>
        </div>
      </article>
    </div>
  );
}
