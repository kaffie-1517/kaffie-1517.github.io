"use client";

import { useState } from "react";
import { profile, socials } from "@/content";

// Composes a draft in the visitor's own mail app; nothing is sent from this site.
export function MailApp() {
  const [subject, setSubject] = useState("Hi Jasmeet");
  const [body, setBody] = useState("");
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-end border-b border-white/10 px-4 pb-2 pt-3">
        <a href={href} className="rounded-md bg-blue-500 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-400">
          Open in mail app ↗
        </a>
      </div>
      <Field label="To:">
        <span className="rounded bg-blue-500/20 px-1.5 text-blue-300">{profile.email}</span>
      </Field>
      <Field label="Subject:">
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full bg-transparent outline-none" />
      </Field>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write a message… (it opens in your own mail app)"
        className="flex-1 resize-none bg-transparent px-5 py-4 text-[15px] leading-relaxed outline-none placeholder:text-zinc-600"
      />
      <div className="flex flex-wrap gap-4 border-t border-white/10 px-5 py-3 text-sm">
        {socials.map((s) => (
          <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white">
            {s.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2 text-sm">
      <span className="w-16 shrink-0 text-zinc-500">{label}</span>
      {children}
    </div>
  );
}
