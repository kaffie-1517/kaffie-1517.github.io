"use client";

import { useEffect, useId, useState } from "react";
import type { AppId } from "@/content";

// macOS-style app icons, drawn here as SVG (no Apple artwork is bundled).
// Ids from useId keep gradients unique per instance: a hidden duplicate id (desktop vs phone) blanks the fill.

function Squircle({ children, defs }: { children: React.ReactNode; defs?: React.ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]">
      {defs && <defs>{defs}</defs>}
      {children}
      {/* top sheen, the same on every icon */}
      <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#icon-sheen)" />
      <rect x="4.5" y="4.5" width="91" height="91" rx="21.5" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
    </svg>
  );
}

// Shared sheen gradient, rendered once in the page.
export function IconDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="icon-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FinderIcon() {
  const a = useId();
  const b = useId();
  return (
    <Squircle
      defs={
        <>
          <linearGradient id={a} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1ab3fb" />
            <stop offset="1" stopColor="#1167e8" />
          </linearGradient>
          <linearGradient id={b} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4f8fd" />
            <stop offset="1" stopColor="#c9dcf3" />
          </linearGradient>
        </>
      }
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill={`url(#${b})`} />
      {/* left half with the profile edge */}
      <path d="M26 4h28c-4 10-8 22-9 34-.4 4 1 6 5 6h4c-1 10-1 20 1 30 1 7 3 14 6 22H26A22 22 0 0 1 4 74V26A22 22 0 0 1 26 4z" fill={`url(#${a})`} />
      <rect x="30" y="30" width="5" height="13" rx="2.5" fill="#0b2a55" />
      <rect x="66" y="30" width="5" height="13" rx="2.5" fill="#0b2a55" />
      <path d="M27 64c13 9 33 9 46 0" stroke="#0b2a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </Squircle>
  );
}

function AppStoreIcon() {
  const a = useId();
  return (
    <Squircle
      defs={
        <linearGradient id={a} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1fc8ff" />
          <stop offset="1" stopColor="#0d64f0" />
        </linearGradient>
      }
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill={`url(#${a})`} />
      <g stroke="white" strokeWidth="7.5" strokeLinecap="round" fill="none">
        <path d="M43 26l22 39" />
        <path d="M57 26L35 65" />
        <path d="M24 56h52" />
      </g>
    </Squircle>
  );
}

function NotesIcon() {
  const a = useId();
  return (
    <Squircle
      defs={
        <linearGradient id={a} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe066" />
          <stop offset="1" stopColor="#f7c512" />
        </linearGradient>
      }
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#fbfaf7" />
      <path d="M26 4h48a22 22 0 0 1 22 22v4H4v-4A22 22 0 0 1 26 4z" fill={`url(#${a})`} />
      <line x1="10" y1="31.5" x2="90" y2="31.5" stroke="#b9a35a" strokeWidth="1.4" strokeDasharray="1.6 2.6" />
      {[48, 62, 76].map((y) => (
        <line key={y} x1="14" y1={y} x2="86" y2={y} stroke="#cfcfd4" strokeWidth="1.6" />
      ))}
    </Squircle>
  );
}

function CalendarIcon() {
  // Live date, like the real dock icon.
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => setD(new Date()), []);
  const weekday = d ? d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase() : "";
  const day = d ? String(d.getDate()) : "";
  return (
    <Squircle>
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#fbfbfd" />
      <text x="50" y="30" textAnchor="middle" fontSize="15" fontWeight="600" fill="#ff3b30" fontFamily="-apple-system, BlinkMacSystemFont, sans-serif">
        {weekday}
      </text>
      <text x="50" y="78" textAnchor="middle" fontSize="50" fontWeight="300" fill="#1d1d1f" fontFamily="-apple-system, BlinkMacSystemFont, sans-serif">
        {day}
      </text>
    </Squircle>
  );
}

function TerminalIcon() {
  const a = useId();
  return (
    <Squircle
      defs={
        <linearGradient id={a} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4a4f" />
          <stop offset="1" stopColor="#1c1c1f" />
        </linearGradient>
      }
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#d9d9de" />
      <rect x="10" y="12" width="80" height="76" rx="11" fill={`url(#${a})`} />
      <path d="M22 34l13 9-13 9" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="40" y1="56" x2="56" y2="56" stroke="white" strokeWidth="5" strokeLinecap="round" />
    </Squircle>
  );
}

function MailIcon() {
  const a = useId();
  return (
    <Squircle
      defs={
        <linearGradient id={a} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fc3ff" />
          <stop offset="1" stopColor="#1a6ff2" />
        </linearGradient>
      }
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill={`url(#${a})`} />
      <rect x="18" y="28" width="64" height="44" rx="6" fill="white" />
      <path d="M20 31l30 22 30-22" stroke="#9fc4f5" strokeWidth="3.5" fill="none" strokeLinejoin="round" />
    </Squircle>
  );
}

export function AppIcon({ id }: { id: AppId }) {
  switch (id) {
    case "about":
      return <FinderIcon />;
    case "projects":
      return <AppStoreIcon />;
    case "blog":
      return <NotesIcon />;
    case "experience":
      return <CalendarIcon />;
    case "terminal":
      return <TerminalIcon />;
    case "mail":
      return <MailIcon />;
  }
}

// Brand tiles for the phone home screen (iOS-style squircles).
export function BrandTile({ id }: { id: "github" | "linkedin" | "youtube" | "blog" }) {
  const bg = { github: "#24292f", linkedin: "#0a66c2", youtube: "#ff0033", blog: "#2962ff" }[id];
  const Icon = Glyph[id];
  return (
    <span className="relative grid h-full w-full place-items-center rounded-[22%] text-white shadow-[0_6px_10px_rgba(0,0,0,0.35)]" style={{ background: bg }}>
      <Icon className="h-1/2 w-1/2" />
    </span>
  );
}

type GlyphProps = { className?: string };

export const Glyph = {
  apple: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  ),
  github: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  ),
  linkedin: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.15-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4z" />
    </svg>
  ),
  youtube: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />
    </svg>
  ),
  blog: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </svg>
  ),
  mail: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  ),
  wifi: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 18.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM5.6 13.6a9 9 0 0 1 12.8 0l-1.8 1.8a6.5 6.5 0 0 0-9.2 0zM2 10a14 14 0 0 1 20 0l-1.8 1.8a11.5 11.5 0 0 0-16.4 0z" />
    </svg>
  ),
  signal: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="2" y="15" width="4" height="6" rx="1" />
      <rect x="8" y="11" width="4" height="10" rx="1" />
      <rect x="14" y="7" width="4" height="14" rx="1" />
      <rect x="20" y="3" width="3" height="18" rx="1" opacity="0.4" />
    </svg>
  ),
  search: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </svg>
  ),
  controlCenter: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="2.5" y="5" width="19" height="6" rx="3" />
      <circle cx="18.5" cy="8" r="1.6" fill="currentColor" stroke="none" />
      <rect x="2.5" y="13" width="19" height="6" rx="3" />
      <circle cx="5.5" cy="16" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  folder: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
    </svg>
  ),
  star: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
    </svg>
  ),
  helm: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="12" y1="1.5" x2="12" y2="6" transform={`rotate(${a} 12 12)`} strokeLinecap="round" />
      ))}
    </svg>
  ),
  person: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1-4 3.8-6 7-6s6 2 7 6" strokeLinecap="round" />
    </svg>
  ),
  cap: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 9L12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-5" />
    </svg>
  ),
  people: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <circle cx="9" cy="9" r="3" />
      <circle cx="17" cy="10" r="2.4" />
      <path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5M15 14.6c2.6-.4 4.6 1.2 5.4 4.4" />
    </svg>
  ),
  share: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v12M8 7l4-4 4 4" />
      <path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16" />
    </svg>
  ),
  send: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M3.4 20.4l17.4-7.5a1 1 0 0 0 0-1.8L3.4 3.6a.8.8 0 0 0-1.1 1l2.4 6.4 8.8 1-8.8 1-2.4 6.4a.8.8 0 0 0 1.1 1z" />
    </svg>
  ),
};
