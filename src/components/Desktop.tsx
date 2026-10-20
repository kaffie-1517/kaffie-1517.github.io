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
  const appName = focused ? apps.find((a) => a.id === focused.id)!.label : "Finder";

  return (
    <div ref={deskRef} className="wallpaper fixed inset-0 overflow-hidden">
      <MenuBar appName={appName} openApp={openApp} closeAll={() => setOpen([])} closeFocused={() => focused && close(focused.id)} />

      {/* Laid out in columns inside the area between menu bar and dock, so nothing overlaps at any desktop size.
          Items are still free to drag anywhere (drag uses transforms, not layout). */}
      <div className="absolute inset-x-[4vw] bottom-28 top-14 flex select-none gap-[3vw] text-[clamp(14px,1.15vw,17px)]">
        <div className="flex w-[min(36vw,500px)] shrink-0 flex-col gap-[4vh]">
          <Sticky bounds={deskRef} className="-rotate-1" tone="yellow">
            <h2 className="mb-3 text-[1.45em] font-bold">About me</h2>
            <p className="mb-3">Hey, I&apos;m {profile.short}, {profile.title}.</p>
            <p>{profile.bio}</p>
          </Sticky>
          <Sticky bounds={deskRef} className="ml-[8%] -rotate-1" tone="green">
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-green-900/70">⚒ Stack</p>
            <p>{profile.stack.join(" · ")}</p>
          </Sticky>
        </div>

        <div className="flex w-[min(25vw,340px)] shrink-0 flex-col gap-[4vh] pt-[7vh]">
          <Sticky bounds={deskRef} className="rotate-1" tone="blue">
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-900/70">✦ Now</p>
            <p>{profile.now}</p>
          </Sticky>
          <ImpactWidget bounds={deskRef} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-end">
          <p className="pointer-events-none mb-4 hidden font-mono text-sm italic text-white/45 xl:block">psst… try dragging things ✦</p>
          <div className="grid grid-cols-[repeat(2,7.5rem)] gap-x-2 gap-y-[3vh]">
            <span />
            <DesktopFile bounds={deskRef} label="me.png" photo onOpen={() => openApp("about")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt="" draggable={false} className="h-full w-full bg-zinc-200 object-cover object-top" />
            </DesktopFile>
            <DesktopFile bounds={deskRef} label="projects/" onOpen={() => openApp("projects")}>
              <Folder />
            </DesktopFile>
            <DesktopFile bounds={deskRef} label="kubectl.sh" onOpen={() => openApp("terminal")}>
              <AppIcon id="terminal" />
            </DesktopFile>
            <DesktopFile bounds={deskRef} label="blog.md" onOpen={() => openApp("blog")}>
              <AppIcon id="blog" />
            </DesktopFile>
          </div>
        </div>
      </div>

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
      className={`relative cursor-grab px-[1.6em] pb-[1.6em] pt-[2.3em] leading-relaxed shadow-[0_18px_40px_rgba(0,0,0,0.45)] before:absolute before:inset-x-0 before:top-0 before:h-6 active:cursor-grabbing ${TONES[tone]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function DesktopFile({
  bounds,
  label,
  onOpen,
  photo,
  children,
}: {
  bounds: RefObject<HTMLDivElement | null>;
  label: string;
  onOpen: () => void;
  photo?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      whileDrag={{ scale: 1.08, zIndex: 5 }}
      onDoubleClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      aria-label={`${label}: double-click to open`}
      className="group relative flex w-[7.5rem] cursor-grab flex-col items-center gap-1 focus:outline-none active:cursor-grabbing"
    >
      {/* Finder draws a rounded selection box behind the icon and an accent pill behind the name. */}
      <span className="grid h-[96px] w-[96px] place-items-center rounded-[12px] group-focus:bg-black/25 group-focus:ring-1 group-focus:ring-white/20">
        {photo ? (
          <span className="h-[72px] w-[72px] overflow-hidden rounded-[4px] border-[2.5px] border-white bg-white shadow-[0_4px_12px_rgba(0,0,0,0.4)]">{children}</span>
        ) : (
          <span className="h-[84px] w-[84px]">{children}</span>
        )}
      </span>
      <span className="rounded-[5px] px-1.5 text-[13px] font-bold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)] group-focus:bg-[var(--accent)] group-focus:[text-shadow:none]">
        {label}
      </span>
    </motion.button>
  );
}

// macOS folder in the system accent colour: back panel with tab, a sheet of paper, lighter front panel.
function Folder() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]">
      <path d="M5 14.5A3.5 3.5 0 0 1 8.5 11h15.2a3 3 0 0 1 2.2 1l3.3 3.5H55.5A3.5 3.5 0 0 1 59 19v28H5z" fill="var(--accent)" />
      <path d="M5 14.5A3.5 3.5 0 0 1 8.5 11h15.2a3 3 0 0 1 2.2 1l3.3 3.5H55.5A3.5 3.5 0 0 1 59 19v28H5z" fill="black" opacity="0.18" />
      <rect x="8" y="18.5" width="48" height="10" rx="2" fill="white" opacity="0.92" />
      <rect x="5" y="22" width="54" height="31" rx="3.5" fill="var(--accent)" />
      <rect x="5" y="22" width="54" height="31" rx="3.5" fill="url(#folder-front)" />
      <defs>
        <linearGradient id="folder-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.28" />
          <stop offset="0.08" stopColor="white" stopOpacity="0.1" />
          <stop offset="1" stopColor="black" stopOpacity="0.06" />
        </linearGradient>
      </defs>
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
      className="glass relative w-full cursor-grab rounded-[24px] p-5 text-white active:cursor-grabbing"
    >
      <p className="font-mono text-xs text-white/55">$ kubectl top jasmeet</p>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
        {impact.map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-bold tabular-nums">{s.value}</p>
            <p className="text-xs leading-snug text-white/65">{s.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
