"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { apps, impact, profile, type AppId } from "@/content";
import { AppView } from "./AppView";
import { Dock } from "./Dock";
import { AppIcon } from "./icons";
import { MenuBar } from "./MenuBar";
import { Window, type Rect } from "./Window";

type Open = { id: AppId; z: number; rect: Rect };

// Smaller default sizes for apps that don't need the whole screen.
const SIZE: Partial<Record<AppId, [number, number]>> = { terminal: [760, 480], mail: [640, 520], about: [900, 620] };

function rectFor(id: AppId, n: number): Rect {
  const [w0, h0] = SIZE[id] ?? [1080, 720];
  const width = Math.min(w0, window.innerWidth - 80);
  const height = Math.min(h0, window.innerHeight - 150);
  return {
    width,
    height,
    left: Math.max(16, (window.innerWidth - width) / 2 + n * 26),
    top: Math.max(40, (window.innerHeight - 96 - height) / 2 + n * 22),
  };
}

export function Desktop() {
  const deskRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Open[]>([]);
  const zTop = useRef(10);

  const focus = useCallback((id: AppId) => {
    const z = ++zTop.current;
    setOpen((o) => o.map((w) => (w.id === id ? { ...w, z } : w)));
  }, []);

  const openApp = useCallback((id: AppId) => {
    const z = ++zTop.current;
    setOpen((o) =>
      o.some((w) => w.id === id) ? o.map((w) => (w.id === id ? { ...w, z } : w)) : [...o, { id, z, rect: rectFor(id, o.length % 4) }],
    );
  }, []);

  const close = (id: AppId) => setOpen((o) => o.filter((w) => w.id !== id));

  // Deep link: /#projects opens that app.
  useEffect(() => {
    const id = window.location.hash.slice(1) as AppId;
    if (apps.some((a) => a.id === id)) openApp(id);
  }, [openApp]);

  const focused = open.reduce<Open | null>((a, w) => (!a || w.z > a.z ? w : a), null);
  const appName = focused ? apps.find((a) => a.id === focused.id)!.label : profile.short;

  return (
    <div ref={deskRef} className="wallpaper fixed inset-0 overflow-hidden">
      <MenuBar appName={appName} onOpenAbout={() => openApp("about")} onOpenTerminal={() => openApp("terminal")} />

      <p className="pointer-events-none absolute right-[16%] top-[13%] font-mono text-sm italic text-zinc-500">psst… drag things around, double-click to open ✦</p>

      <Sticky bounds={deskRef} className="left-[6%] top-[17%] w-[min(34vw,520px)] -rotate-1" tone="yellow">
        <h2 className="mb-3 text-2xl font-bold">About me</h2>
        <p className="mb-3">
          Hey, I&apos;m {profile.short}, {profile.title}.
        </p>
        <p>{profile.bio}</p>
      </Sticky>

      <Sticky bounds={deskRef} className="left-[44%] top-[26%] w-[min(22vw,340px)] rotate-1" tone="blue">
        <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-900/70">✦ Now</p>
        <p>{profile.now}</p>
      </Sticky>

      <Sticky bounds={deskRef} className="left-[20%] top-[59%] w-[min(26vw,400px)] -rotate-1" tone="green">
        <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-green-900/70">⚒ Stack</p>
        <p>{profile.stack.join(" · ")}</p>
      </Sticky>

      <ImpactWidget bounds={deskRef} />

      <DesktopFile bounds={deskRef} className="right-[5%] top-[18%]" label="me.png" onOpen={() => openApp("about")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt="" draggable={false} className="h-full w-full rounded-lg bg-zinc-200 object-cover object-top" />
      </DesktopFile>
      <DesktopFile bounds={deskRef} className="right-[13%] top-[34%]" label="projects/" onOpen={() => openApp("projects")}>
        <Folder />
      </DesktopFile>
      <DesktopFile bounds={deskRef} className="right-[5%] top-[50%]" label="kubectl.sh" onOpen={() => openApp("terminal")}>
        <div className="h-full w-full p-1.5">
          <AppIcon id="terminal" />
        </div>
      </DesktopFile>
      <DesktopFile bounds={deskRef} className="right-[13%] top-[66%]" label="blog.md" onOpen={() => openApp("blog")}>
        <div className="h-full w-full p-1.5">
          <AppIcon id="blog" />
        </div>
      </DesktopFile>

      <AnimatePresence>
        {open.map((w) => (
          <Window
            key={w.id}
            title={apps.find((a) => a.id === w.id)!.label}
            rect={w.rect}
            z={w.z}
            focused={focused?.id === w.id}
            bounds={deskRef}
            onFocus={() => focus(w.id)}
            onClose={() => close(w.id)}
          >
            <AppView id={w.id} openApp={openApp} />
          </Window>
        ))}
      </AnimatePresence>

      <Dock open={open.map((w) => w.id)} onOpen={openApp} />
    </div>
  );
}

const TONES = {
  yellow: "bg-[#fdf08a] text-zinc-800 before:bg-[#ece07a]",
  blue: "bg-[#c9defc] text-zinc-800 before:bg-[#b5cdf0]",
  green: "bg-[#d5efc4] text-zinc-800 before:bg-[#c2e0ae]",
};

function Sticky({ bounds, className, tone, children }: { bounds: RefObject<HTMLDivElement | null>; className: string; tone: keyof typeof TONES; children: React.ReactNode }) {
  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      whileDrag={{ scale: 1.03, rotate: 0, zIndex: 5 }}
      className={`absolute cursor-grab px-7 pb-7 pt-10 text-[17px] leading-relaxed shadow-[0_18px_40px_rgba(0,0,0,0.45)] before:absolute before:inset-x-0 before:top-0 before:h-6 active:cursor-grabbing ${TONES[tone]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function DesktopFile({ bounds, className, label, onOpen, children }: { bounds: RefObject<HTMLDivElement | null>; className: string; label: string; onOpen: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      whileDrag={{ scale: 1.08, zIndex: 5 }}
      onDoubleClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      aria-label={`${label}: double-click to open`}
      className={`group absolute flex w-28 cursor-grab flex-col items-center gap-1.5 focus:outline-none active:cursor-grabbing ${className}`}
    >
      <span className="h-20 w-20 overflow-hidden rounded-xl shadow-[0_10px_24px_rgba(0,0,0,0.5)] ring-white/40 group-focus:ring-2">{children}</span>
      <span className="rounded px-1.5 font-mono text-sm text-zinc-200 group-focus:bg-blue-600">{label}</span>
    </motion.button>
  );
}

function Folder() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full bg-transparent">
      <path d="M6 16a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v4H6z" fill="#3b82f6" />
      <rect x="6" y="22" width="52" height="32" rx="4" fill="#60a5fa" />
    </svg>
  );
}

function ImpactWidget({ bounds }: { bounds: RefObject<HTMLDivElement | null> }) {
  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      whileDrag={{ scale: 1.02, zIndex: 5 }}
      className="absolute left-[50%] top-[60%] w-[300px] cursor-grab rounded-3xl border border-white/10 bg-zinc-900/70 p-5 text-zinc-100 shadow-2xl backdrop-blur-xl active:cursor-grabbing"
    >
      <p className="font-mono text-xs text-zinc-500">$ kubectl top jasmeet</p>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
        {impact.map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-bold tabular-nums">{s.value}</p>
            <p className="text-xs leading-snug text-zinc-400">{s.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
