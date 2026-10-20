"use client";

import { useEffect, useId, useState } from "react";
import type { AppId } from "@/content";

// macOS Tahoe icons in the Dark appearance: a dark glassy tile with a coloured glyph. Drawn here as SVG
// (no Apple artwork is bundled). Ids from useId keep gradients unique per instance: a hidden duplicate id
// (desktop vs phone) would blank the fill.

const FONT = "-apple-system, BlinkMacSystemFont, sans-serif";

function DarkTile({ children, defs }: { children: React.ReactNode; defs?: React.ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]">
      {defs && <defs>{defs}</defs>}
      <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#tile-dark)" />
      {children}
      {/* glass rim: bright at the top, fading down */}
      <rect x="4.6" y="4.6" width="90.8" height="90.8" rx="21.4" fill="none" stroke="url(#tile-rim)" strokeWidth="1.2" />
    </svg>
  );
}

// Shared gradients, rendered once in the page.
export function IconDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="tile-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3b40" />
          <stop offset="1" stopColor="#1b1b1e" />
        </linearGradient>
        <linearGradient id="tile-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="white" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="glyph-blue" gradientUnits="userSpaceOnUse" x1="0" y1="15" x2="0" y2="85">
          <stop offset="0" stopColor="#5fb2ff" />
          <stop offset="1" stopColor="#1f6fff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FinderIcon() {
  const blue = useId();
  const dark = useId();
  // Right part of the face is blue; features are blue on the dark side and dark on the blue side.
  const region = "M57 4C52 18 49 30 48 41c-.4 4 1.6 6.5 5.5 6.5H56c-1.6 12-1.4 26 1 38.5L59 96h15a22 22 0 0 0 22-22V26A22 22 0 0 0 74 4z";
  const features = (
    <>
      <rect x="30" y="29" width="6.5" height="17" rx="3.25" />
      <rect x="63.5" y="29" width="6.5" height="17" rx="3.25" />
      <path d="M23 63c16 13 38 13 54-2" strokeWidth="5.5" strokeLinecap="round" fill="none" />
    </>
  );
  return (
    <DarkTile
      defs={
        <>
          <clipPath id={blue}>
            <path d={region} />
          </clipPath>
          <clipPath id={dark}>
            <path d={`M0 0H100V100H0Z ${region}`} clipRule="evenodd" />
          </clipPath>
        </>
      }
    >
      <path d={region} fill="url(#glyph-blue)" />
      <g clipPath={`url(#${dark})`} fill="#3d9bff" stroke="#3d9bff">
        {features}
      </g>
      <g clipPath={`url(#${blue})`} fill="#1b1b1e" stroke="#1b1b1e">
        {features}
      </g>
    </DarkTile>
  );
}

function AppStoreIcon() {
  return (
    <DarkTile>
      <g stroke="url(#glyph-blue)" strokeWidth="7.5" strokeLinecap="round" fill="none">
        <path d="M44 22l24 44" />
        <path d="M56 22L32 66" />
        <path d="M23 56h54" />
      </g>
    </DarkTile>
  );
}

function NotesIcon() {
  return (
    <DarkTile>
      <path d="M26 4h48a22 22 0 0 1 22 22v5H4v-5A22 22 0 0 1 26 4z" fill="#ffd60a" />
      <line x1="10" y1="33.5" x2="90" y2="33.5" stroke="#ffd60a" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="1.6 2.6" />
      {[50, 64, 78].map((y) => (
        <line key={y} x1="15" y1={y} x2="85" y2={y} stroke="white" strokeOpacity="0.28" strokeWidth="1.8" />
      ))}
    </DarkTile>
  );
}

function CalendarIcon() {
  // Live date, like the real dock icon.
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => setD(new Date()), []);
  const weekday = d ? d.toLocaleDateString("en-US", { weekday: "short" }) : "";
  const day = d ? String(d.getDate()) : "";
  return (
    <DarkTile>
      <text x="50" y="31" textAnchor="middle" fontSize="16" fontWeight="600" fill="#ff453a" fontFamily={FONT}>
        {weekday}
      </text>
      <text x="50" y="79" textAnchor="middle" fontSize="50" fontWeight="300" fill="white" fontFamily={FONT}>
        {day}
      </text>
    </DarkTile>
  );
}

function TerminalIcon() {
  return (
    <DarkTile>
      <path d="M24 27l14 10-14 10" stroke="white" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="45" y1="49" x2="60" y2="49" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
    </DarkTile>
  );
}

function MailIcon() {
  return (
    <DarkTile>
      <rect x="20" y="30" width="60" height="41" rx="7" fill="url(#glyph-blue)" />
      <path d="M22.5 34l27.5 20 27.5-20" stroke="#1b1b1e" strokeWidth="3.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </DarkTile>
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
export function BrandTile({ id }: { id: "github" | "linkedin" | "x" | "youtube" | "blog" }) {
  const bg = { github: "#24292f", linkedin: "#0a66c2", x: "#000000", youtube: "#ff0033", blog: "#2962ff" }[id];
  const Icon = Glyph[id];
  return (
    <span className="relative grid h-full w-full place-items-center rounded-[22%] text-white shadow-[0_6px_10px_rgba(0,0,0,0.35)]" style={{ background: bg }}>
      <Icon className="h-1/2 w-1/2" />
    </span>
  );
}

type GlyphProps = { className?: string };

// Annular sector (a band of the Wi-Fi fan) centred on (cx, cy), spanning 45° either side of straight up.
function fan(cx: number, cy: number, r1: number, r2: number) {
  const a = Math.PI / 4;
  const pt = (r: number, sign: number) => `${(cx + sign * r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)}`;
  if (r1 === 0) return `M${cx} ${cy}L${pt(r2, -1)}A${r2} ${r2} 0 0 1 ${pt(r2, 1)}Z`;
  return `M${pt(r1, -1)}L${pt(r2, -1)}A${r2} ${r2} 0 0 1 ${pt(r2, 1)}L${pt(r1, 1)}A${r1} ${r1} 0 0 0 ${pt(r1, -1)}Z`;
}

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
  x: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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
  // Proportions from Apple's symbol: bands and gaps both ~17% of the outer radius, ±45°, a wedge at the bottom.
  wifi: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 28 24" className={className} fill="currentColor" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" aria-hidden>
      {[
        [0, 4.65],
        [8.95, 10.95],
        [15.55, 17.45],
      ].map(([r1, r2]) => (
        <path key={r2} d={fan(14, 21.3, r1, r2)} />
      ))}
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
  // SF "switch.2": an outlined toggle with its knob on the left, above a solid toggle with a knob-shaped hole on the right.
  controlCenter: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="4.65" y="2.65" width="14.7" height="8.7" rx="4.35" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="9" cy="7" r="2.45" />
      <path fillRule="evenodd" d="M9.2 12.8h5.6a4.2 4.2 0 0 1 0 8.4H9.2a4.2 4.2 0 0 1 0-8.4zM15 14.55a2.45 2.45 0 1 0 0 4.9 2.45 2.45 0 0 0 0-4.9z" />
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
  ellipsis: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <circle cx="5" cy="12" r="1.9" />
      <circle cx="12" cy="12" r="1.9" />
      <circle cx="19" cy="12" r="1.9" />
    </svg>
  ),
  compose: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13" />
      <path d="M17.6 3.6a1.9 1.9 0 0 1 2.8 2.8L12 14.8l-3.6.8.8-3.6z" />
    </svg>
  ),
  checklist: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="5.5" cy="7" r="2.6" fill="currentColor" stroke="none" />
      <path d="M4.3 7l.9.9 1.6-1.7" stroke="#1e1e22" strokeWidth="1.3" />
      <circle cx="5.5" cy="16.5" r="2.4" />
      <path d="M11 7h9M11 16.5h9" />
    </svg>
  ),
  table: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9.5h18M3 14.5h18M9 9.5v10M15 9.5v10" />
    </svg>
  ),
  paperclip: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.7-7.7" />
    </svg>
  ),
  newFolder: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d="M3 8a2 2 0 0 1 2-2h4l2 2h5M3 8v9.5A2.5 2.5 0 0 0 5.5 20h12a2.5 2.5 0 0 0 2.5-2.5V12" />
      <path d="M19 3v6M16 6h6" />
    </svg>
  ),
  sidebar: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="M9.5 4.5v15" />
      <path d="M5.5 8h2M5.5 11h2" strokeLinecap="round" />
    </svg>
  ),
  searchMenu: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 28 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="10" cy="10" r="6" />
      <path d="M14.5 14.5L19 19M21.5 9.5l2.2 2.2 2.2-2.2" />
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
