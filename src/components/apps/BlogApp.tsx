"use client";

import { useMemo, useState } from "react";
import { notes, type Note } from "@/content";
import { Glyph } from "../icons";
import { Capsule, CapsuleButton, SearchBox, SideHeading, SideItem, Sidebar } from "./ui";

type Folder = "All" | Note["folder"];

const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", opts);
const FOLDER_NAME: Record<Folder, string> = { All: "All Notes", Blog: "Hashnode", Posts: "LinkedIn" };

// Notes groups by month this year, by year before that.
function groupLabel(date: string) {
  const d = new Date(`${date}T00:00:00`);
  return d.getFullYear() === new Date().getFullYear() ? d.toLocaleDateString("en-GB", { month: "long" }) : String(d.getFullYear());
}

// Styled after macOS Notes (Tahoe): floating sidebar, note list with big section headings, glass capsule toolbar.
export function BlogApp() {
  const [folder, setFolder] = useState<Folder>("All");
  const [query, setQuery] = useState("");
  const [id, setId] = useState(notes[0].id);
  const [showList, setShowList] = useState(true); // narrow layouts: list or note
  const [big, setBig] = useState(false); // the "Aa" button: larger text

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => folder === "All" || n.folder === folder)
      .filter((n) => !q || `${n.title} ${n.body.join(" ")}`.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [folder, query]);

  const groups = useMemo(() => {
    const m = new Map<string, Note[]>();
    list.forEach((n) => m.set(groupLabel(n.date), [...(m.get(groupLabel(n.date)) ?? []), n]));
    return [...m.entries()];
  }, [list]);

  const note = notes.find((n) => n.id === id) ?? notes[0];
  const count = (f: Folder) => (f === "All" ? notes.length : notes.filter((n) => n.folder === f).length);

  return (
    <div className="@container flex h-full text-white">
      <Sidebar className="w-56 @4xl:flex">
        <SideHeading>Writing</SideHeading>
        {(["All", "Blog", "Posts"] as Folder[]).map((f) => (
          <SideItem key={f} active={folder === f} onClick={() => setFolder(f)} icon={<Glyph.folder className="h-[17px] w-[17px]" />} count={count(f)}>
            {FOLDER_NAME[f]}
          </SideItem>
        ))}
      </Sidebar>

      <section className={`w-full shrink-0 flex-col border-r border-white/[0.08] @2xl:flex @2xl:w-[300px] ${showList ? "flex" : "hidden"}`}>
        <div className="flex items-start justify-between px-5 pb-2 pt-[var(--app-top)] @4xl:pt-[14px]">
          <div>
            <p className="text-[19px] font-bold leading-tight">{FOLDER_NAME[folder]}</p>
            <p className="text-[14px] text-white/50">{list.length} notes</p>
          </div>
        </div>
        <div className="px-4 @4xl:hidden">
          <SearchBox value={query} onChange={setQuery} />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6">
          {groups.map(([label, items]) => (
            <div key={label}>
              <p className="mx-2 border-b border-white/[0.09] pb-2 pt-5 text-[21px] font-bold">{label}</p>
              {items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => (setId(n.id), setShowList(false))}
                  className={`group mt-1 block w-full rounded-[10px] px-2 text-left ${n.id === id ? "bg-white/[0.12]" : "hover:bg-white/[0.05]"}`}
                >
                  <div className="mx-1 border-b border-white/[0.09] py-3 group-last:border-b-0">
                    <p className="truncate text-[16px] font-bold">{n.title}</p>
                    <p className="truncate text-[14px]">
                      <span className="text-white/85">{fmt(n.date, { day: "2-digit", month: "2-digit", year: "2-digit" })}</span>
                      <span className="text-white/50">&nbsp;&nbsp;{n.body[0]}</span>
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[14px] text-white/50">
                      <Glyph.folder className="h-[14px] w-[14px]" /> {n.where}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ))}
          {list.length === 0 && <p className="px-3 pt-6 text-white/50">No notes match “{query}”.</p>}
        </div>
      </section>

      <article className={`relative min-w-0 flex-1 flex-col @2xl:flex ${showList ? "hidden" : "flex"}`}>
        {/* Toolbar: glass capsules, each button does something. */}
        <div className="flex shrink-0 items-center gap-2 px-4 pb-2 pt-[10px]">
          <button onClick={() => setShowList(true)} className="text-[15px] text-[var(--accent)] @2xl:hidden">
            ‹ Notes
          </button>
          <div className="flex-1" />
          <Capsule>
            <CapsuleButton label={big ? "Smaller text" : "Larger text"} onClick={() => setBig((b) => !b)}>
              <span className="text-[17px] font-medium leading-none">Aa</span>
            </CapsuleButton>
          </Capsule>
          <Capsule>
            <CapsuleButton label={`Open on ${note.where}`} href={note.url}>
              <Glyph.share className="h-[17px] w-[17px]" />
            </CapsuleButton>
          </Capsule>
          <Capsule className="hidden w-52 px-3 @4xl:flex">
            <Glyph.search className="relative z-[2] h-[15px] w-[15px] shrink-0 text-white/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search notes"
              className="relative z-[2] ml-2 w-full bg-transparent text-[15px] text-white outline-none placeholder:text-white/45"
            />
          </Capsule>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-8 pb-10 @2xl:px-14">
          <p className="text-center text-[13px] text-white/45">{fmt(note.date, { day: "numeric", month: "long", year: "numeric" })}</p>
          <h1 className={`mt-4 font-bold leading-tight tracking-tight ${big ? "text-[38px]" : "text-[30px]"}`}>{note.title}</h1>
          <div className={`mt-5 space-y-4 leading-relaxed text-white/85 ${big ? "text-[21px]" : "text-[17px]"}`}>
            {note.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href={note.url} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-[var(--accent)] px-5 py-2 text-[15px] font-semibold text-white hover:brightness-110">
              Read on {note.where} →
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
