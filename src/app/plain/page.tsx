import type { Metadata } from "next";
import Link from "next/link";
import { community, education, experience, impact, notes, openSource, profile, projects, socials } from "@/content";

export const metadata: Metadata = { title: `${profile.name} · plain view` };

// The no-windows version: one column, scannable in ten seconds.
export default function Plain() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 text-zinc-200">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ‹ Back to the desktop
      </Link>

      <header className="mt-8 flex items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt={profile.name} className="h-20 w-20 rounded-2xl bg-zinc-200 object-cover object-top" />
        <div>
          <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
          <p className="text-zinc-400">
            {profile.title} · {profile.tagline}
          </p>
        </div>
      </header>
      <p className="mt-6 leading-relaxed">{profile.bio}</p>
      <p className="mt-2 leading-relaxed text-zinc-400">{profile.now}</p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <a href={`mailto:${profile.email}`} className="text-blue-400 hover:underline">
          {profile.email}
        </a>
        {socials.map((s) => (
          <a key={s.id} href={s.url} className="text-blue-400 hover:underline">
            {s.label}
          </a>
        ))}
      </p>

      <Section title="Impact">
        <ul className="grid grid-cols-2 gap-3">
          {impact.map((s) => (
            <li key={s.label}>
              <span className="text-xl font-bold text-white">{s.value}</span> <span className="text-sm text-zinc-400">{s.label}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Experience">
        {experience.map((r) => (
          <div key={`${r.org}-${r.title}`} className="mb-5">
            <p className="font-semibold text-white">
              {r.title}, {r.org}
            </p>
            <p className="text-sm text-zinc-500">{r.dates}</p>
            <ul className="mt-1 list-disc pl-5 text-[15px] text-zinc-300">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {projects.map((p) => (
          <div key={p.id} className="mb-5">
            <p className="font-semibold text-white">
              {p.name} <span className="font-normal text-zinc-500">· {p.category}</span>
            </p>
            <p className="text-[15px] text-zinc-300">{p.summary}</p>
            {p.metric && <p className="text-sm text-zinc-400">{p.metric}</p>}
            <p className="mt-1 flex gap-3 text-sm">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} className="text-blue-400 hover:underline">
                  {l.label}
                </a>
              ))}
            </p>
          </div>
        ))}
      </Section>

      <Section title="Open source">
        {openSource.map((o) => (
          <div key={o.id} className="mb-4">
            <a href={o.url} className="font-semibold text-white hover:underline">
              {o.name}
            </a>{" "}
            <span className="text-sm text-zinc-500">· {o.org}</span>
            <p className="text-[15px] text-zinc-300">{o.summary}</p>
          </div>
        ))}
      </Section>

      <Section title="Writing">
        <ul className="space-y-1.5">
          {notes.map((n) => (
            <li key={n.id}>
              <a href={n.url} className="text-blue-400 hover:underline">
                {n.title}
              </a>{" "}
              <span className="text-sm text-zinc-500">
                · {n.where}, {n.date}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education & community">
        <ul className="list-disc space-y-1 pl-5 text-[15px] text-zinc-300">
          {education.map((e) => (
            <li key={e.school}>
              {e.degree}, {e.school} ({e.dates})
            </li>
          ))}
          {community.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">{title}</h2>
      {children}
    </section>
  );
}
