"use client";

import { useState } from "react";
import { community, education, impact, profile, socials } from "@/content";
import { Chips, Pill, SideItem } from "./ProjectsApp";

type Tab = "about" | "education" | "community";
const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "about", label: "About me", icon: "☺" },
  { id: "education", label: "Education", icon: "◇" },
  { id: "community", label: "Community", icon: "◎" },
];

export function AboutApp() {
  const [tab, setTab] = useState<Tab>("about");

  return (
    <div className="@container flex h-full">
      <aside className="hidden w-52 shrink-0 border-r border-white/10 bg-white/[0.03] px-3 pt-[var(--app-top)] @2xl:block">
        <p className="mb-2 px-3 text-xs font-semibold text-zinc-500">Favourites</p>
        {TABS.map((t) => (
          <SideItem key={t.id} active={tab === t.id} onClick={() => setTab(t.id)} icon={t.icon}>
            {t.label}
          </SideItem>
        ))}
      </aside>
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
                <p className="text-lg text-zinc-400">
                  {profile.title} · {profile.tagline}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {profile.badges.map((b) => (
                    <span key={b} className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-zinc-200">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-zinc-200">{profile.bio}</p>
            <p className="mt-3 leading-relaxed text-zinc-400">{profile.now}</p>
            <div className="mt-6 grid gap-3 @xl:grid-cols-2">
              {impact.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-2xl font-bold tabular-nums">{s.value}</p>
                  <p className="text-sm text-zinc-400">{s.label}</p>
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
              <div key={e.school} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-lg font-semibold">{e.school}</p>
                <p className="text-zinc-400">{e.degree}</p>
                <p className="mt-1 text-sm text-zinc-500">{e.dates}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "community" && (
          <div className="max-w-2xl">
            <h1 className="mb-4 text-3xl font-bold tracking-tight">Community</h1>
            <ul className="space-y-3">
              {community.map((c) => (
                <li key={c} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-zinc-200">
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
