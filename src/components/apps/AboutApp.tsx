"use client";

import { useState } from "react";
import { community, education, impact, profile, socials } from "@/content";
import { Glyph } from "../icons";
import { Chips, LogoTile, Pill, SideHeading, SideItem, Sidebar } from "./ui";

type Tab = "about" | "education" | "community";
const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "about", label: "About Me", icon: <Glyph.person className="h-4 w-4" /> },
  { id: "education", label: "Education", icon: <Glyph.cap className="h-4 w-4" /> },
  { id: "community", label: "Community", icon: <Glyph.people className="h-4 w-4" /> },
];

export function AboutApp() {
  const [tab, setTab] = useState<Tab>("about");

  return (
    <div className="@container flex h-full">
      <Sidebar className="w-52 @2xl:flex">
        <SideHeading>Favourites</SideHeading>
        {TABS.map((t) => (
          <SideItem key={t.id} active={tab === t.id} onClick={() => setTab(t.id)} icon={t.icon}>
            {t.label}
          </SideItem>
        ))}
        <SideHeading>Elsewhere</SideHeading>
        {socials.map((s) => {
          const Icon = Glyph[s.id];
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="mb-0.5 flex items-center gap-2.5 rounded-[9px] px-2.5 py-[7px] text-[14px] text-white/85 hover:bg-white/[0.06]">
              <Icon className="h-4 w-4 text-blue-400" />
              {s.label}
            </a>
          );
        })}
      </Sidebar>
      <main className="min-w-0 flex-1 overflow-y-auto px-6 pb-10 pt-[var(--app-top)] @2xl:px-10">
        <div className="mb-5 flex gap-2 @2xl:hidden">
          {TABS.map((t) => (
            <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </Pill>
          ))}
        </div>

        {tab === "about" && (
          <div className="max-w-3xl">
            <div className="flex flex-col gap-6 @xl:flex-row @xl:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={profile.name} className="h-32 w-32 rounded-3xl bg-zinc-200 object-cover object-top shadow-xl" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                <p className="text-lg text-white/60">
                  {profile.title} · {profile.tagline}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {profile.badges.map((b) => (
                    <span key={b} className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-white/90">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-white/90">{profile.bio}</p>
            <p className="mt-3 leading-relaxed text-white/60">{profile.now}</p>
            <div className="mt-6 grid gap-3 @xl:grid-cols-2">
              {impact.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-2xl font-bold tabular-nums">{s.value}</p>
                  <p className="text-sm text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
            <Chips items={profile.stack} />
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {socials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        )}

        {tab === "education" && (
          <div className="max-w-2xl space-y-3">
            <h1 className="mb-4 text-3xl font-bold tracking-tight">Education</h1>
            {education.map((e) => (
              <div key={e.school} className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-5">
                <LogoTile src={e.logo} alt={`${e.school} logo`} size="h-14 w-14" />
                <div>
                <p className="text-lg font-semibold">{e.school}</p>
                <p className="text-white/60">{e.degree}</p>
                <p className="mt-1 text-sm text-white/45">{e.dates}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "community" && (
          <div className="max-w-2xl">
            <h1 className="mb-4 text-3xl font-bold tracking-tight">Community</h1>
            <ul className="space-y-3">
              {community.map((c) => (
                <li key={c} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-white/90">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
