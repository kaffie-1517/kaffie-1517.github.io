"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { apps, impact, profile, socials, type AppId } from "@/content";
import { AppView } from "./AppView";
import { AppIcon, Glyph } from "./icons";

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
      <div className="mb-4 flex items-center justify-between px-2 text-[15px] font-semibold">
        <span suppressHydrationWarning>{time}</span>
        <Glyph.wifi className="h-4 w-4" />
      </div>

      <button onClick={() => setApp("about")} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-zinc-900/70 p-4 text-left backdrop-blur-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt={profile.name} className="h-16 w-16 rounded-2xl bg-zinc-200 object-cover object-top" />
        <div>
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-zinc-400">
            {profile.title} · {profile.tagline}
          </p>
        </div>
      </button>

      <div className="mt-4 rounded-3xl border border-white/10 bg-zinc-900/70 p-5 backdrop-blur-xl">
        <p className="font-mono text-xs text-zinc-500">$ kubectl top jasmeet</p>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
          {impact.map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold tabular-nums">{s.value}</p>
              <p className="text-xs leading-snug text-zinc-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-3xl border border-white/10 bg-[#c9defc] p-5 text-zinc-800">
        <p className="mb-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-900/70">✦ Now</p>
        <p className="text-[15px] leading-relaxed">{profile.now}</p>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-y-5">
        {GRID.map((id) => (
          <HomeIcon key={id} id={id} onOpen={setApp} />
        ))}
        {socials.map((s) => {
          const Icon = Glyph[s.id];
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1.5">
              <span className="grid h-[60px] w-[60px] place-items-center rounded-2xl bg-zinc-800 shadow-lg">
                <Icon className="h-7 w-7" />
              </span>
              <span className="text-xs">{s.label}</span>
            </a>
          );
        })}
      </div>

      </div>

      <nav className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[420px] justify-around rounded-[32px] border border-white/10 bg-white/10 px-3 py-3 backdrop-blur-2xl">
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
            className="fixed inset-0 z-50 flex flex-col bg-[#1e1e20]"
          >
            <div className="flex h-12 shrink-0 items-center border-b border-white/10 px-4">
              <button onClick={() => setApp(null)} className="text-[15px] text-blue-400">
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
      <span className="text-xs">{label(id)}</span>
    </button>
  );
}
