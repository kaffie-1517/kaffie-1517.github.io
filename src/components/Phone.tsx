"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { apps, impact, profile, socials, type AppId } from "@/content";
import { AppView } from "./AppView";
import { AppIcon, BrandTile, Glyph } from "./icons";

const DOCK: AppId[] = ["projects", "blog", "experience", "mail"];
const GRID: AppId[] = ["about", "terminal"];

export function Phone() {
  const [app, setApp] = useState<AppId | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="wallpaper min-h-dvh text-zinc-100">
      <div className="mx-auto flex max-w-md flex-col px-5 pb-32 pt-3">
      <div className="mb-4 flex items-center justify-between px-3 text-[16px] font-semibold">
        <span suppressHydrationWarning>{time}</span>
        <span className="flex items-center gap-1.5">
          <Glyph.signal className="h-[15px] w-[17px]" />
          <Glyph.wifi className="h-[15px] w-[15px]" />
          <span aria-hidden className="relative h-[12px] w-[25px] rounded-[4px] border border-white/50 p-[1.5px]">
            <span className="block h-full w-[80%] rounded-[2px] bg-white" />
          </span>
        </span>
      </div>

      <button onClick={() => setApp("about")} className="glass relative flex items-center gap-4 rounded-[26px] p-4 text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt={profile.name} className="h-16 w-16 rounded-2xl bg-zinc-200 object-cover object-top" />
        <div>
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-white/65">
            {profile.title} · {profile.tagline}
          </p>
        </div>
      </button>

      <div className="glass relative mt-4 rounded-[26px] p-5">
        <p className="font-mono text-xs text-white/55">$ kubectl top jasmeet</p>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
          {impact.map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold tabular-nums">{s.value}</p>
              <p className="text-xs leading-snug text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-[26px] bg-[#c9defc] p-5 text-zinc-800 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <p className="mb-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-900/70">✦ Now</p>
        <p className="text-[15px] leading-relaxed">{profile.now}</p>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-y-5">
        {GRID.map((id) => (
          <HomeIcon key={id} id={id} onOpen={setApp} />
        ))}
        {socials.map((s) => {
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1.5">
              <span className="h-[60px] w-[60px]">
                <BrandTile id={s.id} />
              </span>
              <span className="text-xs font-medium [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">{s.label}</span>
            </a>
          );
        })}
      </div>

      </div>

      <nav className="glass fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[420px] justify-around rounded-[34px] px-3 py-3">
        {DOCK.map((id) => (
          <button key={id} aria-label={`Open ${label(id)}`} onClick={() => setApp(id)} className="h-[60px] w-[60px]">
            <AppIcon id={id} />
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {app && (
          <motion.div
            key={app}
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 40 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#1c1c1f]"
          >
            <div className="flex h-12 shrink-0 items-center border-b border-white/10 px-4">
              <button onClick={() => setApp(null)} className="text-[16px] text-[#0a84ff]">
                ‹ Home
              </button>
              <span className="flex-1 pr-12 text-center font-semibold">{label(app)}</span>
            </div>
            <div className="min-h-0 flex-1 [--app-top:1rem]">
              <AppView id={app} openApp={setApp} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const label = (id: AppId) => apps.find((a) => a.id === id)!.label;

function HomeIcon({ id, onOpen }: { id: AppId; onOpen: (id: AppId) => void }) {
  return (
    <button onClick={() => onOpen(id)} className="flex flex-col items-center gap-1.5">
      <span className="h-[60px] w-[60px]">
        <AppIcon id={id} />
      </span>
      <span className="text-xs font-medium [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">{label(id)}</span>
    </button>
  );
}
