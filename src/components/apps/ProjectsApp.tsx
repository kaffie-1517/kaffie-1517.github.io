"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { openSource, profile, projects, type Project } from "@/content";
import { Glyph } from "../icons";
import { Badge, Chips, LogoTile, Pill, SearchBox, SideItem, Sidebar } from "./ui";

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
      <Sidebar
        className="w-60 @2xl:flex"
        footer={
          <div className="flex items-center gap-2.5 border-t border-white/10 px-1.5 pt-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt="" className="h-8 w-8 rounded-full bg-zinc-200 object-cover object-top" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13px] font-semibold">{profile.name}</p>
              <p className="truncate text-[12px] text-white/50">M.Tech · IIT Patna</p>
            </div>
          </div>
        }
      >
        <SearchBox value={query} onChange={(v) => (setQuery(v), setSelected(null), setTab("discover"))} />
        <SideItem active={tab === "discover"} onClick={() => (setTab("discover"), setSelected(null))} icon={<Glyph.star className="h-4 w-4" />}>
          Discover
        </SideItem>
        <SideItem active={tab === "oss"} onClick={() => (setTab("oss"), setSelected(null))} icon={<Glyph.helm className="h-4 w-4" />}>
          Open Source
        </SideItem>
      </Sidebar>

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
                    className="group rounded-[20px] border border-white/10 bg-white/[0.05] p-5 transition hover:bg-white/[0.08]"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <LogoTile src={o.logo} alt={`${o.name} logo`} size="h-14 w-14" />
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
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Projects I love</p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white @2xl:text-5xl">{p.headline}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/85">{p.summary}</p>
          </div>
          <div className="relative mt-6 flex items-center gap-3">
            <Badge colors={["#ffffff33", "#ffffff22"]} glyph={p.glyph} logo={p.logo} />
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
      <Badge colors={p.colors} glyph={p.glyph} logo={p.logo} />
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
          <Badge colors={p.colors} glyph={p.glyph} logo={p.logo} large />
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
