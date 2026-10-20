"use client";

import { useState } from "react";
import { profile, socials } from "@/content";
import { Glyph } from "../icons";

// Composes a draft in the visitor's own mail app; nothing is sent from this site.
export function MailApp() {
  const [subject, setSubject] = useState("Hi Jasmeet");
  const [body, setBody] = useState("");
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 pl-[calc(var(--app-top)*2.4)] pr-4 pt-3">
        <p className="text-[15px] font-semibold">New Message</p>
        <a href={href} aria-label="Send from your mail app" className="glass relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white hover:brightness-125">
          <Glyph.send className="h-4 w-4 text-[#0a84ff]" /> Send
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
