"use client";

import { useEffect, useState } from "react";
import { education, experience, profile } from "@/content";
import { Chips, LogoTile, Segmented } from "./ui";

const FIRST_YEAR = 2022;
const LAST_YEAR = 2026;

// Position on the timeline as a 0–100 percentage.
function pct(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const span = (LAST_YEAR - FIRST_YEAR + 1) * 12;
  return Math.min(100, Math.max(0, (((y - FIRST_YEAR) * 12 + (m - 1)) / span) * 100));
}

type View = "year" | "list";

// Styled after macOS Calendar: toolbar with a segmented control, big month title, Year view as a timeline.
export function ExperienceApp() {
  const [view, setView] = useState<View>("year");
  const [open, setOpen] = useState<number | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const today = now ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` : `${LAST_YEAR}-10`;
  const month = now ? now.toLocaleDateString("en-US", { month: "long" }) : "";
  const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

  return (
    <div className="@container flex h-full flex-col">
      <div className="flex shrink-0 items-center justify-center px-5 pb-2 pt-[14px] @2xl:pl-28">
        <Segmented
          options={[
            { id: "year", label: "Year" },
            { id: "list", label: "List" },
          ]}
          value={view}
          onChange={setView}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-12 @2xl:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-end justify-between pt-3">
            <h1 className="text-[34px] font-bold tracking-tight">
              {month} <span className="font-normal">{now?.getFullYear()}</span>
            </h1>
            <span className="glass relative mb-2 rounded-full px-4 py-1 text-[14px]">Today</span>
          </div>

          {view === "year" && (
            <div className="mt-5 hidden rounded-[20px] border border-white/10 bg-white/[0.04] p-5 @2xl:block">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-lg font-semibold">
                  {FIRST_YEAR} – {LAST_YEAR}
                </p>
                <p className="flex items-center gap-1.5 text-sm font-medium text-red-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  {month.slice(0, 3)} {now?.getFullYear()}
                </p>
              </div>
              <div className="grid text-xs text-white/45" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
                {years.map((y) => (
                  <span key={y} className="pl-2">
                    {y}
                  </span>
                ))}
              </div>
              <div className="relative mt-3 space-y-2.5">
                <div className="pointer-events-none absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
                  {years.map((y) => (
                    <span key={y} className="border-l border-white/[0.07]" />
                  ))}
                </div>
                {experience.map((r, i) => {
                  const left = pct(r.start);
                  const width = Math.max(pct(r.end ?? today) - left, 2);
                  const outside = width < 16; // too short for its label: put the label beside the bar
                  return (
                    <div key={`${r.org}-${r.title}`} className="relative h-10">
                      {outside && (
                        <span className="absolute flex h-10 items-center gap-2 pr-2 text-sm text-white/85" style={{ right: `${100 - left}%` }}>
                          <LogoTile src={r.logo} alt="" size="h-6 w-6 !rounded-md !p-0.5" />
                          {r.label}
                        </span>
                      )}
                      <button
                        onClick={() => (setView("list"), setOpen(i))}
                        title={`${r.title}, ${r.org}`}
                        style={{ left: `${left}%`, width: `${width}%`, background: `${r.color}40`, borderColor: r.color }}
                        className="absolute flex h-10 items-center gap-2 overflow-hidden whitespace-nowrap rounded-[10px] border-l-[3px] px-2 text-left text-sm font-medium hover:brightness-125"
                      >
                        {!outside && (
                          <>
                            <LogoTile src={r.logo} alt="" size="h-6 w-6 !rounded-md !p-0.5" />
                            {r.label}
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
                <div className="pointer-events-none absolute -top-1 bottom-0 w-[2px] rounded bg-red-500" style={{ left: `${pct(today)}%` }}>
                  <span className="absolute -left-[3px] -top-1 h-2 w-2 rounded-full bg-red-500" />
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.04]">
            {experience.map((r, i) => (
              <div key={`${r.org}-${r.title}`} className="flex gap-4 border-b border-white/[0.08] p-5 last:border-b-0">
                <span className="w-[3px] shrink-0 rounded-full" style={{ background: r.color }} />
                <LogoTile src={r.logo} alt={`${r.org} logo`} size="h-14 w-14" />
                <div className="min-w-0 flex-1">
                  <p className="text-[19px] font-semibold leading-snug">{r.org}</p>
                  <p className="text-white/60">{r.title}</p>
                  <p className="mt-1 text-[15px] text-white/50">
                    {r.dates}
                    <button onClick={() => setOpen(open === i ? null : i)} className="ml-4 text-[#0a84ff] hover:underline">
                      {open === i ? "Hide details" : "View details"} ›
                    </button>
                  </p>
                  {open === i && (
                    <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-white/80">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Education</p>
          <div className="mt-3 grid gap-3 @2xl:grid-cols-2">
            {education.map((e) => (
              <div key={e.school} className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                <LogoTile src={e.logo} alt={`${e.school} logo`} size="h-14 w-14" />
                <div>
                  <p className="font-semibold">{e.school}</p>
                  <p className="text-sm text-white/60">{e.degree}</p>
                  <p className="mt-0.5 text-sm text-white/45">{e.dates}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Stack</p>
          <Chips items={profile.stack} />
        </div>
      </div>
    </div>
  );
}
