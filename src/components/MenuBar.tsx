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
    <header className="fixed inset-x-0 top-0 z-[9500] flex h-8 select-none items-center justify-between bg-black/15 px-3 text-[13.5px] font-medium text-white backdrop-blur-2xl [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]">
      <div className="flex items-center gap-1" ref={ref}>
        <button aria-label="Apple menu" onClick={() => setMenu((m) => !m)} className={`rounded-md px-2.5 py-1 ${menu ? "bg-white/20" : "hover:bg-white/10"}`}>
          <Glyph.apple className="h-[15px] w-[15px] -translate-y-px" />
        </button>
        <span className="px-2 font-bold">{appName}</span>
        {menu && (
          <div className="glass-dark absolute left-2 top-[34px] w-60 rounded-xl p-1.5 font-normal [text-shadow:none]">
            <MenuItem onClick={() => (setMenu(false), onOpenAbout())}>About {profile.short}</MenuItem>
            <div className="mx-2 my-1 h-px bg-white/10" />
            <MenuItem onClick={() => (setMenu(false), onOpenTerminal())}>Open Terminal…</MenuItem>
            <Link href="/plain" className="block rounded-md px-3 py-1 hover:bg-blue-500">
              Plain View
            </Link>
            <div className="mx-2 my-1 h-px bg-white/10" />
            <a href={`mailto:${profile.email}`} className="block rounded-md px-3 py-1 hover:bg-blue-500">
              Contact {profile.short}…
            </a>
          </div>
        )}
      </div>
      <div className="flex items-center gap-[18px] pr-1">
        <a href={`mailto:${profile.email}`} aria-label="Email" className="opacity-95 hover:opacity-100">
          <Glyph.mail className="h-[17px] w-[17px]" />
        </a>
        {socials.map((s) => {
          const Icon = Glyph[s.id];
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="opacity-95 hover:opacity-100">
              <Icon className="h-[15px] w-[15px]" />
            </a>
          );
        })}
        <span aria-hidden className="relative h-[11px] w-[23px] rounded-[3.5px] border border-white/60 p-[1.5px]">
          <span className="block h-full w-[80%] rounded-[1.5px] bg-white" />
          <span className="absolute -right-[3.5px] top-[2.5px] h-[4px] w-[1.5px] rounded-r bg-white/60" />
        </span>
        <Glyph.wifi className="h-[15px] w-[15px]" />
        <Glyph.search className="h-[14px] w-[14px]" />
        <Glyph.controlCenter className="h-[16px] w-[16px]" />
        <time suppressHydrationWarning className="tabular-nums">
          {stamp}
        </time>
      </div>
    </header>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="block w-full rounded-md px-3 py-1 text-left hover:bg-blue-500">
      {children}
    </button>
  );
}
