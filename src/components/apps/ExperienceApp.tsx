"use client";

import { useState } from "react";
import { education, experience, profile } from "@/content";
import { Chips } from "./ProjectsApp";

const FIRST_YEAR = 2022;
const LAST_YEAR = 2026;

// Position on the timeline as a 0–100 percentage.
function pct(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const span = (LAST_YEAR - FIRST_YEAR + 1) * 12;
  return Math.min(100, Math.max(0, (((y - FIRST_YEAR) * 12 + (m - 1)) / span) * 100));
}

function nowYm() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function ExperienceApp() {
  const [open, setOpen] = useState<number | null>(null);
  const today = nowYm();
  const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

  return (
    <div className="@container h-full overflow-y-auto px-5 pb-12 pt-[var(--app-top)] @2xl:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight @2xl:text-4xl">
          Experience <span className="font-normal text-zinc-500">{FIRST_YEAR}–{LAST_YEAR}</span>
        </h1>

        <div className="mt-6 hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 @2xl:block">
          <div className="relative">
            <div className="ml-0 grid text-xs text-zinc-500" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
              {years.map((y) => (
                <span key={y} className="border-l border-white/10 pl-2">
                  {y}
                </span>
              ))}
            </div>
            <div className="relative mt-3 space-y-2">
              {experience.map((r, i) => {
                const left = pct(r.start);
                const width = Math.max(pct(r.end ?? today) - left, 2);
                const outside = width < 16; // too short for its label: put the label beside the bar
                return (
                  <div key={`${r.org}-${r.title}`} className="relative h-9">
                    {outside && (
                      <span className="absolute flex h-9 items-center pr-2 text-sm text-zinc-300" style={{ right: `${100 - left}%` }}>
                        {r.label}
                      </span>
                    )}
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      title={`${r.title}, ${r.org}`}
                      style={{ left: `${left}%`, width: `${width}%`, background: `${r.color}33`, borderColor: r.color }}
                      className="absolute flex h-9 items-center overflow-hidden whitespace-nowrap rounded-md border-l-4 px-2 text-left text-sm font-medium hover:brightness-125"
                    >
                      {!outside && r.label}
                    </button>
                  </div>
                );
              })}
              <div className="pointer-events-none absolute -top-2 bottom-0 w-px bg-red-500" style={{ left: `${pct(today)}%` }}>
                <span className="absolute -top-1 -translate-x-1/2 rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white">now</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          {experience.map((r, i) => (
            <div key={`${r.org}-${r.title}`} className="flex gap-4 border-b border-white/10 p-5 last:border-b-0">
              <span className="w-1 shrink-0 rounded-full" style={{ background: r.color }} />
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg font-bold text-white" style={{ background: r.color }}>
                {r.mark}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold">{r.org}</p>
                <p className="text-zinc-400">{r.title}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {r.dates}
                  <button onClick={() => setOpen(open === i ? null : i)} className="ml-3 text-blue-400 hover:underline">
                    {open === i ? "Hide details" : "View details"} ›
                  </button>
                </p>
                {open === i && (
                  <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-zinc-300">
                    {r.points.map((p) => (
                      <li key={p}>· {p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Education</p>
        <div className="mt-3 grid gap-3 @2xl:grid-cols-2">
          {education.map((e) => (
            <div key={e.school} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-semibold">{e.school}</p>
              <p className="text-sm text-zinc-400">{e.degree}</p>
              <p className="mt-1 text-sm text-zinc-500">{e.dates}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Stack</p>
        <Chips items={profile.stack} />
      </div>
    </div>
  );
}
