"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { notes, type AppId, type Note } from "@/content";
import { Glyph } from "../icons";
import { SearchBox, SideHeading, SideItem, Sidebar } from "./ui";

type Folder = "All" | Note["folder"];

const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", opts);
const FOLDER_NAME: Record<Folder, string> = { All: "All Notes", Blog: "Hashnode", Posts: "LinkedIn" };

// Notes groups by month this year, by year before that.
function groupLabel(date: string) {
  const d = new Date(`${date}T00:00:00`);
  return d.getFullYear() === new Date().getFullYear() ? d.toLocaleDateString("en-GB", { month: "long" }) : String(d.getFullYear());
}

// Styled after macOS Notes (Tahoe): floating sidebar with New Folder + sidebar toggle, list header with a "…" button,
// and the editor toolbar of glass capsules: compose · [Aa, checklist, table, attach] · [share, …] · search.
export function BlogApp({ openApp }: { openApp: (id: AppId) => void }) {
  const [folder, setFolder] = useState<Folder>("All");
  const [query, setQuery] = useState("");
  const [id, setId] = useState(notes[0].id);
  const [showList, setShowList] = useState(true); // narrow layouts: list or note
  const [sidebar, setSidebar] = useState(true);
  const [newestFirst, setNewestFirst] = useState(true);
  const [big, setBig] = useState(false); // "Aa": larger text
  const [copied, setCopied] = useState(false);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => folder === "All" || n.folder === folder)
      .filter((n) => !q || `${n.title} ${n.body.join(" ")}`.toLowerCase().includes(q))
      .sort((a, b) => (newestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [folder, query, newestFirst]);

  const groups = useMemo(() => {
    const m = new Map<string, Note[]>();
    list.forEach((n) => m.set(groupLabel(n.date), [...(m.get(groupLabel(n.date)) ?? []), n]));
    return [...m.entries()];
  }, [list]);

  const note = notes.find((n) => n.id === id) ?? notes[0];
  const count = (f: Folder) => (f === "All" ? notes.length : notes.filter((n) => n.folder === f).length);

  const copyLink = () =>
    navigator.clipboard?.writeText(note.url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });

  return (
    <div className="@container flex h-full text-white">
      {sidebar && (
        <Sidebar
          className="w-56 @4xl:flex"
          tools={
            <>
              <ToolIcon label="New Folder" onClick={() => setFolder("All")}>
                <Glyph.newFolder className="h-[19px] w-[19px]" />
              </ToolIcon>
              <ToolIcon label="Hide Sidebar" onClick={() => setSidebar(false)}>
                <Glyph.sidebar className="h-[19px] w-[19px]" />
              </ToolIcon>
            </>
          }
        >
          <SideHeading>Writing</SideHeading>
          {(["All", "Blog", "Posts"] as Folder[]).map((f) => (
            <SideItem key={f} active={folder === f} onClick={() => setFolder(f)} icon={<Glyph.folder className="h-[17px] w-[17px]" />} count={count(f)}>
              {FOLDER_NAME[f]}
            </SideItem>
          ))}
        </Sidebar>
      )}

      <section className={`w-full shrink-0 flex-col border-r border-white/[0.08] @2xl:flex @2xl:w-[300px] ${showList ? "flex" : "hidden"}`}>
        <div className={`relative flex items-center justify-between gap-2 pb-2 pl-5 pr-3 pt-[var(--app-top)] @4xl:pt-[11px] ${sidebar ? "" : "@4xl:pl-[118px]"}`}>
          {!sidebar && (
            <span className="absolute left-[78px] top-[11px] hidden @4xl:block">
              <ToolIcon label="Show Sidebar" onClick={() => setSidebar(true)}>
                <Glyph.sidebar className="h-[19px] w-[19px] text-white/55" />
              </ToolIcon>
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-[17px] font-bold leading-tight">{FOLDER_NAME[folder]}</p>
            <p className="text-[13px] text-white/50">{list.length} notes</p>
          </div>
          <Menu
            label="View options"
            className="h-10 w-10 rounded-full"
            items={[
              { label: `${newestFirst ? "✓ " : "   "}Newest First`, run: () => setNewestFirst(true) },
              { label: `${newestFirst ? "   " : "✓ "}Oldest First`, run: () => setNewestFirst(false) },
            ]}
          >
            <Glyph.ellipsis className="h-[18px] w-[18px]" />
          </Menu>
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
        <div className="flex shrink-0 items-center gap-2.5 px-3 pb-2 pt-[7px]">
          <button onClick={() => setShowList(true)} className="text-[15px] text-[var(--accent)] @2xl:hidden">
            ‹ Notes
          </button>
          <Glass className="h-10 w-10 rounded-full">
            <Btn label="New Message to Jasmeet" onClick={() => openApp("mail")}>
              <Glyph.compose className="h-[19px] w-[19px]" />
            </Btn>
          </Glass>
          {/* Formatting tools: these stay inert until notes become editable. */}
          <Glass className="hidden h-10 gap-1 rounded-full px-1.5 @3xl:flex">
            <Btn label={big ? "Smaller Text" : "Larger Text"} onClick={() => setBig((b) => !b)}>
              <span className="text-[19px] leading-none">Aa</span>
            </Btn>
            <Btn label="Checklist">
              <Glyph.checklist className="h-[19px] w-[19px]" />
            </Btn>
            <Btn label="Table">
              <Glyph.table className="h-[19px] w-[19px]" />
            </Btn>
            <Btn label="Attach">
              <Glyph.paperclip className="h-[19px] w-[19px]" />
            </Btn>
          </Glass>
          <Glass className="h-10 gap-1 rounded-full px-1.5">
            <Btn label={`Open on ${note.where}`} href={note.url}>
              <Glyph.share className="h-[19px] w-[19px]" />
            </Btn>
            <Menu
              label="More"
              items={[
                { label: copied ? "Copied ✓" : "Copy Link", run: copyLink, keepOpen: true },
                { label: `Open on ${note.where}`, run: () => window.open(note.url, "_blank") },
              ]}
            >
              <Glyph.ellipsis className="h-[18px] w-[18px]" />
            </Menu>
          </Glass>
          <div className="min-w-2 flex-1" />
          <div className="glass relative hidden h-10 min-w-[7.5rem] max-w-56 flex-1 items-center rounded-full px-3 text-white/85 @4xl:flex">
            <Glyph.searchMenu className="relative z-[2] h-[17px] w-[20px] shrink-0 text-white/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search notes"
              className="relative z-[2] ml-2 w-full min-w-0 bg-transparent text-[15px] text-white outline-none placeholder:text-white/50"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-8 pb-10 @2xl:px-14">
          <p className="pt-2 text-center text-[13px] text-white/45">{fmt(note.date, { day: "numeric", month: "long", year: "numeric" })}</p>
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

function Glass({ className, children }: { className: string; children: React.ReactNode }) {
  return <div className={`glass relative flex shrink-0 items-center justify-center text-white/85 ${className}`}>{children}</div>;
}

function Btn({ label, onClick, href, children }: { label: string; onClick?: () => void; href?: string; children: React.ReactNode }) {
  const cls = "relative z-[2] grid h-8 min-w-9 place-items-center rounded-full px-1.5 hover:bg-white/[0.12]";
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={cls}>
      {children}
    </a>
  ) : (
    <button aria-label={label} title={label} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

function ToolIcon({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button aria-label={label} title={label} onClick={onClick} className="grid h-8 w-9 place-items-center rounded-lg hover:bg-white/10 hover:text-white">
      {children}
    </button>
  );
}

// A small glass dropdown, like the "…" menus in Notes.
function Menu({
  label,
  items,
  className = "",
  children,
}: {
  label: string;
  items: { label: string; run: () => void; keepOpen?: boolean }[];
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative z-[3]">
      <button
        aria-label={label}
        title={label}
        onClick={() => setOpen((o) => !o)}
        className={`grid place-items-center text-white/85 ${className ? `glass relative ${className}` : "h-8 min-w-9 rounded-full px-1.5 hover:bg-white/[0.12]"}`}
      >
        <span className="relative z-[2]">{children}</span>
      </button>
      {open && (
        <div className="glass-dark absolute right-0 top-11 min-w-44 rounded-xl p-[5px]">
          {items.map((it) => (
            <button
              key={it.label}
              onClick={() => (it.run(), it.keepOpen ? null : setOpen(false))}
              className="block w-full whitespace-pre rounded-md px-2.5 py-[3px] text-left text-[13.5px] hover:bg-[var(--accent)]"
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
