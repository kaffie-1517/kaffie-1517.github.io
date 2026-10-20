"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { apps, profile, socials, type AppId } from "@/content";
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

type Item = { label: string; run: () => void; shortcut?: string } | "-";

// macOS menu bar: Apple menu, bold app name, real menus that do things, status icons, clock.
export function MenuBar({
  appName,
  openApp,
  closeAll,
  closeFocused,
}: {
  appName: string;
  openApp: (id: AppId) => void;
  closeAll: () => void;
  closeFocused: () => void;
}) {
  const now = useClock();
  const router = useRouter();
  const [menu, setMenu] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setMenu(null);
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  const menus: { id: string; label: React.ReactNode; bold?: boolean; items: Item[] }[] = [
    {
      id: "apple",
      label: <Glyph.apple className="h-[15px] w-[15px] -translate-y-px" />,
      items: [
        { label: `About ${profile.short}`, run: () => openApp("about") },
        "-",
        { label: "Plain View", run: () => router.push("/plain") },
        "-",
        { label: `Contact ${profile.short}…`, run: () => openApp("mail") },
      ],
    },
    { id: "app", label: appName, bold: true, items: [{ label: `About ${appName}`, run: () => openApp("about") }, "-", { label: `Quit ${appName}`, run: closeFocused, shortcut: "⌘Q" }] },
    {
      id: "file",
      label: "File",
      items: [
        { label: "New Message", run: () => openApp("mail"), shortcut: "⌘N" },
        { label: "New Terminal Window", run: () => openApp("terminal") },
        "-",
        { label: "Close Window", run: closeFocused, shortcut: "⌘W" },
      ],
    },
    { id: "edit", label: "Edit", items: [{ label: copied ? "Copied ✓" : "Copy Email Address", run: copyEmail, shortcut: "⌘C" }] },
    { id: "view", label: "View", items: apps.map((a) => ({ label: a.label, run: () => openApp(a.id) })) },
    { id: "window", label: "Window", items: [{ label: "Close All Windows", run: closeAll }, "-", ...socials.map((s) => ({ label: s.label, run: () => window.open(s.url, "_blank") }))] },
    { id: "help", label: "Help", items: [{ label: "Type “help” in Terminal", run: () => openApp("terminal") }, { label: "Plain View", run: () => router.push("/plain") }] },
  ];

  const stamp = now
    ? `${now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "")}  ${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`
    : "";

  return (
    <header className="fixed inset-x-0 top-0 z-[9500] flex h-8 select-none items-center justify-between bg-black/10 px-2 text-[13.5px] font-medium text-white backdrop-blur-2xl [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]">
      <div className="flex items-center" ref={ref}>
        {menus.map((m) => (
          <div key={m.id} className={`relative ${m.id === "file" || m.id === "edit" || m.id === "view" || m.id === "window" || m.id === "help" ? "hidden lg:block" : ""}`}>
            <button
              onClick={() => setMenu(menu === m.id ? null : m.id)}
              onMouseEnter={() => menu && setMenu(m.id)}
              className={`rounded-md px-2.5 py-[3px] ${m.bold ? "font-bold" : ""} ${menu === m.id ? "bg-white/20" : ""}`}
            >
              {m.label}
            </button>
            {menu === m.id && (
              <div className="glass-dark absolute left-0 top-[30px] min-w-56 rounded-xl p-[5px] font-normal [text-shadow:none]">
                {m.items.map((it, i) =>
                  it === "-" ? (
                    <div key={i} className="mx-2.5 my-[5px] h-px bg-white/10" />
                  ) : (
                    <button
                      key={it.label}
                      onClick={() => (it.run(), it.label.startsWith("Copy") ? null : setMenu(null))}
                      className="flex w-full items-center justify-between gap-6 rounded-md px-2.5 py-[3px] text-left text-[13.5px] hover:bg-[var(--accent)]"
                    >
                      {it.label}
                      {it.shortcut && <span className="text-white/45">{it.shortcut}</span>}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[17px] pr-2">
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
        <span className="flex items-center gap-1.5">
          <span className="tabular-nums">100%</span>
          <span aria-hidden className="relative h-[12px] w-[25px] rounded-[4px] border border-white/60 p-[1.5px]">
            <span className="block h-full w-full rounded-[2px] bg-white" />
            <span className="absolute -right-[3.5px] top-[3px] h-[4px] w-[1.5px] rounded-r bg-white/60" />
          </span>
        </span>
        <Glyph.wifi className="h-[15px] w-[15px]" />
        <Glyph.controlCenter className="h-[16px] w-[16px]" />
        <time suppressHydrationWarning className="tabular-nums">
          {stamp}
        </time>
      </div>
    </header>
  );
}
