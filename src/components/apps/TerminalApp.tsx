"use client";

import { useEffect, useRef, useState } from "react";
import { apps, experience, openSource, profile, projects, socials, type AppId } from "@/content";

type Line = { kind: "in" | "out"; text: string };

const PROMPT = "jasmeet@cluster ~ %";

const pad = (s: string, n: number) => (s.length >= n ? s.slice(0, n - 1) + " " : s + " ".repeat(n - s.length));

function run(raw: string, openApp: (id: AppId) => void): string | null {
  const cmd = raw.trim().replace(/\s+/g, " ");
  const [head, ...rest] = cmd.split(" ");
  const arg = rest.join(" ");

  switch (head) {
    case "":
      return "";
    case "help":
      return [
        "whoami                       who is this",
        "kubectl get projects         list projects",
        "kubectl describe project ID  one project in detail",
        "kubectl get oss              open-source work",
        "experience                   where I've worked",
        "open APP                     open an app: " + apps.map((a) => a.id).join(", "),
        "contact                      how to reach me",
        "date                         time where I am",
        "clear                        clear the screen",
      ].join("\n");
    case "whoami":
      return `${profile.name} · ${profile.title} (${profile.tagline})\n${profile.bio}\n\n${profile.now}`;
    case "kubectl": {
      if (arg === "get projects" || arg === "get po" || arg === "get pods") {
        const rows = projects.map((p) => pad(p.id, 14) + pad("Running", 10) + pad(p.category, 26) + (p.metric ?? ""));
        return [pad("NAME", 14) + pad("STATUS", 10) + pad("CATEGORY", 26) + "HIGHLIGHT", ...rows].join("\n");
      }
      if (arg.startsWith("describe project ")) {
        const id = arg.slice("describe project ".length);
        const p = projects.find((x) => x.id === id);
        if (!p) return `Error from server (NotFound): project "${id}" not found. Try: ${projects.map((x) => x.id).join(", ")}`;
        return [`Name:      ${p.name}`, `Category:  ${p.category}`, `Stack:     ${p.stack.join(", ")}`, "", p.summary, ...p.details.map((d) => `  - ${d}`), "", ...p.links.map((l) => `${l.label}: ${l.url}`)].join("\n");
      }
      if (arg === "get oss") return openSource.map((o) => `${pad(o.name, 16)}${o.org}\n${" ".repeat(16)}${o.url}`).join("\n");
      return `error: unknown command "kubectl ${arg}". Try "kubectl get projects".`;
    }
    case "experience":
      return experience.map((r) => `${pad(r.dates, 22)}${r.title}, ${r.org}`).join("\n");
    case "open": {
      const app = apps.find((a) => a.id === arg.toLowerCase() || a.label.toLowerCase() === arg.toLowerCase());
      if (!app) return `open: no app named "${arg}". Apps: ${apps.map((a) => a.id).join(", ")}`;
      openApp(app.id);
      return `Opening ${app.label}…`;
    }
    case "contact":
      return [`email     ${profile.email}`, ...socials.map((s) => `${pad(s.label.toLowerCase(), 10)}${s.url}`)].join("\n");
    case "ls":
      return "projects/  blog/  experience/  README.md  me.png";
    case "cat":
      return arg === "README.md" ? profile.bio : `cat: ${arg || "?"}: try "cat README.md"`;
    case "date":
      return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }) + " (IST, Bangalore)";
    case "sudo":
      return arg === "hire jasmeet" ? `[sudo] permission granted.\nNext step: ${profile.email}` : "sudo: nice try.";
    case "clear":
      return null;
    default:
      return `zsh: command not found: ${head}. Type "help".`;
  }
}

export function TerminalApp({ openApp }: { openApp: (id: AppId) => void }) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: `Last login: ${new Date().toDateString()} on ttys001\nType "help" to see what this terminal can do.` },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Braces matter: newer browsers return a Promise from scroll APIs, and an effect must return nothing.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const submit = (value: string) => {
    const out = run(value, openApp);
    if (value.trim()) setHistory((h) => [value, ...h]);
    setHi(-1);
    setInput("");
    if (out === null) return setLines([]);
    setLines((l) => [...l, { kind: "in", text: value }, ...(out ? [{ kind: "out" as const, text: out }] : [])]);
  };

  const quick = ["whoami", "kubectl get projects", "experience", "contact", "sudo hire jasmeet"];

  return (
    <div className="flex h-full flex-col bg-black/45 font-mono text-[13px] leading-relaxed text-zinc-100" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <p className="pt-[17px] text-center text-[13px] font-semibold text-white/55 [font-family:var(--font-sans)]">jasmeet — -zsh — 90×28</p>
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 pb-3 pt-3">
        {lines.map((l, i) => (
          <pre key={i} className="whitespace-pre-wrap break-words">
            {l.kind === "in" ? (
              <>
                <span className="text-green-400">{PROMPT}</span> {l.text}
              </>
            ) : (
              l.text
            )}
          </pre>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="flex gap-2"
        >
          <label htmlFor="term-input" className="shrink-0 text-green-400">
            {PROMPT}
          </label>
          <input
            id="term-input"
            ref={inputRef}
            value={input}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length) {
                e.preventDefault();
                const n = Math.min(hi + 1, history.length - 1);
                setHi(n);
                setInput(history[n]);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = hi - 1;
                setHi(n);
                setInput(n >= 0 ? history[n] : "");
              }
            }}
            className="min-w-0 flex-1 bg-transparent caret-green-400 outline-none"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-2.5">
        {quick.map((q) => (
          <button key={q} onClick={() => submit(q)} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300 hover:bg-white/10">
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
