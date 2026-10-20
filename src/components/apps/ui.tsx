"use client";

import { Glyph } from "../icons";

// Shared pieces of macOS app chrome.

// Floating glass sidebar (macOS Tahoe): inset from the window edge, rounded, with room for the traffic lights.
export function Sidebar({ children, className = "", footer }: { children: React.ReactNode; className?: string; footer?: React.ReactNode }) {
  return (
    <aside className={`glass relative m-2 mr-0 hidden shrink-0 flex-col rounded-[16px] px-2.5 pb-2.5 pt-12 ${className}`}>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      {footer}
    </aside>
  );
}

export function SideHeading({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 mt-3 px-2.5 text-[11px] font-semibold text-white/45 first:mt-0">{children}</p>;
}

export function SideItem({
  active,
  onClick,
  icon,
  children,
  count,
  tint = "text-blue-400",
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
  count?: number;
  tint?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`mb-0.5 flex w-full items-center gap-2.5 rounded-[9px] px-2.5 py-[7px] text-left text-[14px] ${active ? "bg-white/[0.14]" : "hover:bg-white/[0.06]"}`}
    >
      <span aria-hidden className={`grid h-[18px] w-[18px] place-items-center ${tint}`}>
        {icon}
      </span>
      <span className={`flex-1 ${active ? "text-white" : "text-white/85"}`}>{children}</span>
      {count !== undefined && <span className="text-[13px] text-white/40 tabular-nums">{count}</span>}
    </button>
  );
}

export function SearchBox({ value, onChange, placeholder = "Search" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="mb-3 flex items-center gap-2 rounded-[9px] bg-white/[0.09] px-2.5 py-[6px] text-[14px] text-white/45 focus-within:ring-[3px] focus-within:ring-blue-500/50">
      <Glyph.search className="h-[13px] w-[13px] shrink-0" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-white outline-none placeholder:text-white/40" />
    </label>
  );
}

// Segmented control, as in Calendar's Day / Week / Month / Year.
export function Segmented<T extends string>({ options, value, onChange }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="glass relative flex rounded-full p-[3px] text-[14px]">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={`relative z-[2] rounded-full px-4 py-[5px] ${value === o.id ? "bg-white/20 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" : "text-white/70 hover:text-white"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full px-4 py-1.5 text-sm ${active ? "bg-white/20 text-white" : "bg-white/[0.07] text-white/60"}`}>
      {children}
    </button>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((s) => (
        <span key={s} className="rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-1.5 text-[13px] text-white/80">
          {s}
        </span>
      ))}
    </div>
  );
}

export function Badge({ colors, glyph, large }: { colors: [string, string]; glyph: string; large?: boolean }) {
  return (
    <span
      style={{ background: `linear-gradient(160deg, ${colors[1]}, ${colors[0]})` }}
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-[23%] font-semibold text-white shadow-[0_6px_14px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] ${
        large ? "h-24 w-24 text-4xl" : "h-14 w-14 text-2xl"
      }`}
    >
      {glyph}
    </span>
  );
}

// A company / school logo on a white rounded tile, as in Calendar's experience list.
export function LogoTile({ src, alt, size = "h-12 w-12" }: { src: string; alt: string; size?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-[12px] bg-white p-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.3)] ${size}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-contain" draggable={false} />
    </span>
  );
}
