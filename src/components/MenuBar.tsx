"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile, socials } from "@/content";
import { Glyph } from "./icons";

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function MenuBar({ appName, onOpenAbout, onOpenTerminal }: { appName: string; onOpenAbout: () => void; onOpenTerminal: () => void }) {
  const now = useClock();
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setMenu(false);
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, []);

  const stamp = now
    ? now.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).replace(/,(?=[^,]*$)/, "")
    : "";

  return (
    <header className="fixed inset-x-0 top-0 z-[9500] flex h-8 items-center justify-between bg-black/35 px-4 text-[13px] text-zinc-100 backdrop-blur-xl">
      <div className="flex items-center gap-4" ref={ref}>
        <button aria-label="System menu" onClick={() => setMenu((m) => !m)} className="rounded px-1 py-0.5 hover:bg-white/15">
          <Glyph.helm className="h-4 w-4" />
        </button>
        <span className="font-semibold">{appName}</span>
        {menu && (
          <div className="absolute left-3 top-8 w-56 rounded-lg border border-white/10 bg-zinc-800/95 p-1 shadow-2xl backdrop-blur-xl">
            <MenuItem onClick={() => (setMenu(false), onOpenAbout())}>About {profile.short}</MenuItem>
            <MenuItem onClick={() => (setMenu(false), onOpenTerminal())}>Open Terminal</MenuItem>
            <div className="my-1 h-px bg-white/10" />
            <Link href="/plain" className="block rounded px-3 py-1.5 hover:bg-blue-500">
              Plain view (no windows)
            </Link>
            <a href={`mailto:${profile.email}`} className="block rounded px-3 py-1.5 hover:bg-blue-500">
              Email me
            </a>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <a href={`mailto:${profile.email}`} aria-label="Email" className="opacity-90 hover:opacity-100">
          <Glyph.mail className="h-4 w-4" />
        </a>
        {socials.map((s) => {
          const Icon = Glyph[s.id];
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="opacity-90 hover:opacity-100">
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
        <Glyph.wifi className="h-4 w-4" />
        <span aria-hidden className="relative h-3 w-6 rounded-[4px] border border-white/70 p-[1.5px]">
          <span className="block h-full w-full rounded-[2px] bg-green-400" />
          <span className="absolute -right-[3px] top-[3px] h-1 w-[2px] rounded-r bg-white/70" />
        </span>
        <time suppressHydrationWarning className="tabular-nums">
          {stamp}
        </time>
      </div>
    </header>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="block w-full rounded px-3 py-1.5 text-left hover:bg-blue-500">
      {children}
    </button>
  );
}
