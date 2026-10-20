"use client";

import { useId } from "react";
import type { AppId } from "@/content";

// App icons are drawn here (no third-party assets): rounded-square tiles with a simple glyph.
// Gradient ids must be unique per instance: a hidden copy of the same id (desktop vs phone) blanks the fill.
function Tile({ from, to, children }: { from: string; to: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

export function AppIcon({ id }: { id: AppId }) {
  switch (id) {
    case "about":
      return (
        <Tile from="#38bdf8" to="#1d4ed8">
          <circle cx="32" cy="25" r="9" fill="white" />
          <path d="M15 50c2-10 9-15 17-15s15 5 17 15" fill="white" />
        </Tile>
      );
    case "projects":
      return (
        <Tile from="#60a5fa" to="#2563eb">
          <rect x="16" y="16" width="14" height="14" rx="4" fill="white" />
          <rect x="34" y="16" width="14" height="14" rx="4" fill="white" opacity="0.75" />
          <rect x="16" y="34" width="14" height="14" rx="4" fill="white" opacity="0.75" />
          <rect x="34" y="34" width="14" height="14" rx="4" fill="white" />
        </Tile>
      );
    case "blog":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#fafaf9" />
          <path d="M2 16a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v4H2z" fill="#facc15" />
          <line x1="10" y1="20" x2="54" y2="20" stroke="#a16207" strokeDasharray="1.5 2.5" />
          <line x1="12" y1="34" x2="52" y2="34" stroke="#a8a29e" strokeWidth="1.5" />
          <line x1="12" y1="44" x2="52" y2="44" stroke="#a8a29e" strokeWidth="1.5" />
        </svg>
      );
    case "experience":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#fafaf9" />
          <path d="M2 16a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v4H2z" fill="#ef4444" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => (
              <circle key={`${r}-${c}`} cx={13 + c * 7.6} cy={29 + r * 7.5} r="1.7" fill={r === 2 && c === 3 ? "#ef4444" : "#3f3f46"} />
            )),
          )}
        </svg>
      );
    case "terminal":
      return (
        <Tile from="#3f3f46" to="#09090b">
          <path d="M16 22l10 8-10 8" stroke="#4ade80" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="30" y1="42" x2="46" y2="42" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </Tile>
      );
    case "mail":
      return (
        <Tile from="#7dd3fc" to="#0284c7">
          <rect x="13" y="19" width="38" height="26" rx="4" fill="white" />
          <path d="M14 21l18 13 18-13" stroke="#0284c7" strokeWidth="3" fill="none" strokeLinejoin="round" />
        </Tile>
      );
  }
}

type GlyphProps = { className?: string };

export const Glyph = {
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
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  wifi: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 18.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM5.6 13.6a9 9 0 0 1 12.8 0l-1.8 1.8a6.5 6.5 0 0 0-9.2 0zM2 10a14 14 0 0 1 20 0l-1.8 1.8a11.5 11.5 0 0 0-16.4 0z" />
    </svg>
  ),
  helm: ({ className }: GlyphProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="12" y1="1.5" x2="12" y2="6" transform={`rotate(${a} 12 12)`} strokeLinecap="round" />
      ))}
    </svg>
  ),
};
