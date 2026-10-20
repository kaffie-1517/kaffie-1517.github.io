"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { openSource, projects, type Project } from "@/content";

type Tab = "discover" | "oss";

export function ProjectsApp() {
  const [tab, setTab] = useState<Tab>("discover");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => (q ? projects.filter((p) => [p.name, p.category, p.summary, ...p.stack].join(" ").toLowerCase().includes(q)) : projects),
    [q],
  );

  return (
    <div className="@container flex h-full">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-white/10 bg-white/[0.03] px-3 pb-4 pt-[var(--app-top)] @2xl:flex">
        <SearchBox value={query} onChange={(v) => (setQuery(v), setSelected(null), setTab("discover"))} />
        <SideItem active={tab === "discover"} onClick={() => (setTab("discover"), setSelected(null))} icon="☆">
          Discover
        </SideItem>
        <SideItem active={tab === "oss"} onClick={() => (setTab("oss"), setSelected(null))} icon="⎈">
          Open Source
        </SideItem>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto px-5 pb-10 pt-[var(--app-top)] @2xl:px-10">
        <div className="mb-4 flex gap-2 @2xl:hidden">
          <Pill active={tab === "discover"} onClick={() => (setTab("discover"), setSelected(null))}>
            Discover
          </Pill>
          <Pill active={tab === "oss"} onClick={() => (setTab("oss"), setSelected(null))}>
            Open Source
          </Pill>
        </div>

        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <Detail project={selected} onBack={() => setSelected(null)} />
            </motion.div>
          ) : tab === "discover" ? (
            <motion.div key="discover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h1 className="mb-6 text-3xl font-bold tracking-tight @2xl:text-4xl">{q ? `Results for “${query}”` : "Discover"}</h1>
              {!q && <Hero onSelect={setSelected} />}
              <div className="mt-6 grid gap-4 @3xl:grid-cols-2">
                {(q ? filtered : filtered.slice(1)).map((p) => (
                  <Card key={p.id} p={p} onClick={() => setSelected(p)} />
                ))}
                {q && filtered.length === 0 && <p className="text-zinc-400">Nothing matches. Try “Go”, “AWS” or “AI”.</p>}
              </div>
            </motion.div>
          ) : (
            <motion.div key="oss" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h1 className="mb-2 text-3xl font-bold tracking-tight @2xl:text-4xl">Open Source</h1>
              <p className="mb-6 text-zinc-400">CNCF projects I&apos;ve shipped code to.</p>
              <div className="grid gap-4 @3xl:grid-cols-2">
                {openSource.map((o) => (
                  <a
                    key={o.id}
                    href={o.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:bg-white/[0.07]"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <Badge colors={o.colors} glyph={o.name[0]} />
                      <div>
                        <p className="font-semibold">{o.name}</p>
                        <p className="text-sm text-zinc-400">{o.org}</p>
                      </div>
                    </div>
                    <p className="text-[15px] leading-relaxed text-zinc-300">{o.summary}</p>
                    <Chips items={o.stack} />
                    <p className="mt-4 text-sm text-blue-400 group-hover:underline">View on GitHub →</p>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function Hero({ onSelect }: { onSelect: (p: Project) => void }) {
  const [i, setI] = useState(0);
  const p = projects[i];
  const go = (d: number) => setI((n) => (n + d + projects.length) % projects.length);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.button
          key={p.id}
          onClick={() => onSelect(p)}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          style={{ background: `linear-gradient(120deg, ${p.colors[0]}, ${p.colors[1]})` }}
          className="relative flex min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left @2xl:min-h-[320px] @2xl:p-10"
        >
          <span aria-hidden className="pointer-events-none absolute -right-6 -top-10 select-none text-[220px] font-black leading-none text-white/15">
            {p.glyph}
          </span>
          <div className="relative max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Featured project</p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white @2xl:text-5xl">{p.headline}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">{p.summary}</p>
          </div>
          <div className="relative mt-6 flex items-center gap-3">
            <Badge colors={["#ffffff33", "#ffffff22"]} glyph={p.glyph} />
            <div>
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-sm text-white/75">{p.metric ?? p.category}</p>
            </div>
          </div>
        </motion.button>
      </AnimatePresence>
      <ArrowBtn side="left" onClick={() => go(-1)} />
      <ArrowBtn side="right" onClick={() => go(1)} />
      <div className="mt-3 flex justify-center gap-1.5">
        {projects.map((x, n) => (
          <button key={x.id} aria-label={`Show ${x.name}`} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-white" : "w-1.5 bg-white/30"}`} />
        ))}
      </div>
    </div>
  );
}

function Card({ p, onClick }: { p: Project; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:bg-white/[0.07]">
      <Badge colors={p.colors} glyph={p.glyph} />
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-zinc-500">{p.category}</p>
        <p className="mt-1 text-lg font-semibold leading-snug">{p.headline}</p>
        <p className="mt-1 text-sm text-zinc-400">
          {p.name}
          {p.metric ? ` · ${p.metric}` : ""}
        </p>
      </div>
    </button>
  );
}

function Detail({ project: p, onBack }: { project: Project; onBack: () => void }) {
  return (
    <div className="max-w-3xl">
      <button onClick={onBack} className="mb-6 text-sm text-blue-400 hover:underline">
        ‹ Back
      </button>
      <div className="flex items-center gap-5">
        <div className="h-24 w-24 shrink-0">
          <Badge colors={p.colors} glyph={p.glyph} large />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{p.name}</h1>
          <p className="text-zinc-400">{p.category}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="rounded-full bg-blue-500 px-4 py-1 text-sm font-semibold text-white hover:bg-blue-400">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      {p.metric && (
        <div className="mt-6 inline-block rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-200">{p.metric}</div>
      )}
      <p className="mt-6 text-lg leading-relaxed text-zinc-200">{p.summary}</p>
      <ul className="mt-4 space-y-2">
        {p.details.map((d) => (
          <li key={d} className="flex gap-3 leading-relaxed text-zinc-300">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
            {d}
          </li>
        ))}
      </ul>
      <Chips items={p.stack} />
    </div>
  );
}

export function Badge({ colors, glyph, large }: { colors: [string, string]; glyph: string; large?: boolean }) {
  return (
    <span
      style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      className={`grid shrink-0 place-items-center rounded-[22%] font-bold text-white shadow-lg ${large ? "h-24 w-24 text-4xl" : "h-14 w-14 text-2xl"}`}
    >
      {glyph}
    </span>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((s) => (
        <span key={s} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-zinc-300">
          {s}
        </span>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="mb-3 flex items-center gap-2 rounded-lg bg-white/[0.08] px-3 py-1.5 text-sm text-zinc-400 focus-within:ring-2 focus-within:ring-blue-500/60">
      <span aria-hidden>⌕</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search" className="w-full bg-transparent text-zinc-100 outline-none placeholder:text-zinc-500" />
    </label>
  );
}

export function SideItem({ active, onClick, icon, children, count }: { active: boolean; onClick: () => void; icon: string; children: React.ReactNode; count?: number }) {
  return (
    <button
      onClick={onClick}
      className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[15px] ${active ? "bg-white/10 text-blue-400" : "text-zinc-200 hover:bg-white/5"}`}
    >
      <span aria-hidden className="w-4 text-center">
        {icon}
      </span>
      <span className="flex-1">{children}</span>
      {count !== undefined && <span className="text-sm text-zinc-500">{count}</span>}
    </button>
  );
}

export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full px-4 py-1.5 text-sm ${active ? "bg-white/15 text-white" : "bg-white/5 text-zinc-400"}`}>
      {children}
    </button>
  );
}

function ArrowBtn({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      aria-label={side === "left" ? "Previous project" : "Next project"}
      onClick={onClick}
      className={`absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 @2xl:grid place-items-center rounded-full bg-black/40 text-xl text-white backdrop-blur hover:bg-black/60 ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}
