"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, ArrowUpRight } from "lucide-react";
import {
  EXPERIENCES,
  PROJECTS,
  SITE_META,
  TOOL_GROUPS,
} from "@/data/portfolio";

interface HistoryEntry {
  id: number;
  command: string;
  lines: { text: string; href?: string; tone?: "muted" | "accent" | "default" }[];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  "kubectl get exp",
  "which tools",
  "contact",
  "clear",
];

function runCommand(raw: string): HistoryEntry["lines"] {
  const cmd = raw.trim().toLowerCase();

  if (!cmd) return [];

  if (cmd === "help" || cmd === "?") {
    return [
      { text: "Available commands:", tone: "accent" },
      { text: "  whoami            — profile & current role" },
      { text: "  kubectl get exp   — work experience & education" },
      { text: "  ls projects       — list repositories (clickable)" },
      { text: "  which tools       — cloud & devops toolchain" },
      { text: "  cd <section>      — jump to about | experience | work | toolkit | contact" },
      { text: "  open github       — open GitHub profile" },
      { text: "  open linkedin     — open LinkedIn profile" },
      { text: "  clear             — clear terminal output" },
    ];
  }

  if (cmd === "whoami") {
    return [
      { text: `${SITE_META.name} (${SITE_META.role})`, tone: "accent" },
      { text: `Location : ${SITE_META.location}` },
      { text: "Company  : Cygnoz Pvt. Ltd." },
      {
        text: "Focus    : CI/CD, Linux, Docker, AWS/Azure, Kubernetes, Prometheus & Grafana",
        tone: "muted",
      },
    ];
  }

  if (cmd === "kubectl get exp" || cmd === "exp" || cmd === "experience") {
    return [
      { text: "NAME                       COMPANY          PERIOD", tone: "accent" },
      ...EXPERIENCES.map((e) => ({
        text: `${e.role.padEnd(26)} ${e.company.padEnd(16)} ${e.period}`,
      })),
    ];
  }

  if (cmd === "ls" || cmd === "ls projects" || cmd === "projects") {
    return [
      { text: "drwxr-xr-x  amal  projects/", tone: "accent" },
      ...PROJECTS.map((p) => ({
        text: `  [${p.index}] ${p.title} (${p.stack.slice(0, 3).join(", ")}) ↗`,
        href: p.repoUrl,
      })),
    ];
  }

  if (cmd === "which tools" || cmd === "skills" || cmd === "tools") {
    return TOOL_GROUPS.map((g) => ({
      text: `${g.title.padEnd(18)}: ${g.tools.join(", ")}`,
    }));
  }

  if (cmd === "contact") {
    return [
      { text: "LinkedIn : linkedin.com/in/amal-s-pillai-36344a230/ ↗", href: SITE_META.linkedin, tone: "accent" },
      { text: "GitHub   : github.com/amalspillai02 ↗", href: SITE_META.github, tone: "accent" },
    ];
  }

  if (cmd === "open github") {
    window.open(SITE_META.github, "_blank", "noopener,noreferrer");
    return [{ text: "Opening GitHub profile in a new tab...", tone: "accent" }];
  }

  if (cmd === "open linkedin") {
    window.open(SITE_META.linkedin, "_blank", "noopener,noreferrer");
    return [{ text: "Opening LinkedIn profile in a new tab...", tone: "accent" }];
  }

  if (cmd.startsWith("cd ")) {
    const target = cmd.replace("cd ", "").trim().replace(/^#/, "");
    const map: Record<string, string> = {
      home: "#home",
      "~": "#home",
      about: "#about",
      experience: "#experience",
      exp: "#experience",
      work: "#work",
      projects: "#work",
      toolkit: "#toolkit",
      tools: "#toolkit",
      contact: "#contact",
    };
    const selector = map[target];
    if (selector) {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
      return [{ text: `Navigated to ${selector}`, tone: "accent" }];
    }
    return [{ text: `cd: no such section: ${target}`, tone: "muted" }];
  }

  return [
    {
      text: `zsh: command not found: ${raw.trim()}. Type "help" for available commands.`,
      tone: "muted",
    },
  ];
}

export function InteractiveShell() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 0,
      command: "whoami",
      lines: runCommand("whoami"),
    },
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const lines = runCommand(trimmed);
    setHistory((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: trimmed, lines },
    ]);
    setInput("");
  };

  return (
    <section
      aria-label="Interactive terminal"
      className="border-b border-white/10 bg-[#07070a] py-10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          onClick={() => inputRef.current?.focus()}
          className="overflow-hidden rounded-lg border border-white/15 bg-[#050507] shadow-xl"
        >
          {/* Terminal Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0d0d11] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
              <Terminal className="h-3.5 w-3.5 text-emerald-400/80" />
              <span>interactive-shell — try typing a command</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    execute(cmd);
                  }}
                  className="rounded border border-white/10 bg-[#070709] px-2 py-0.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Output History */}
          <div
            ref={outputRef}
            className="max-h-64 space-y-3 overflow-y-auto p-4 font-mono text-xs"
          >
            {history.length === 0 && (
              <p className="text-zinc-500">
                Terminal cleared. Type <span className="text-emerald-400/80">help</span> to see commands.
              </p>
            )}

            {history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400/80">amal@cloud:~$</span>
                  <span className="text-white">{entry.command}</span>
                </div>
                {entry.lines.map((line, i) =>
                  line.href ? (
                    <a
                      key={i}
                      href={line.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 whitespace-pre-wrap text-emerald-300/85 hover:underline"
                    >
                      <span>{line.text}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap ${
                        line.tone === "accent"
                          ? "text-emerald-300/90"
                          : line.tone === "muted"
                            ? "text-zinc-500"
                            : "text-zinc-300"
                      }`}
                    >
                      {line.text}
                    </div>
                  ),
                )}
              </div>
            ))}

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                execute(input);
              }}
              className="flex items-center gap-2 pt-1"
            >
              <label
                htmlFor="terminal-cli-input"
                className="shrink-0 text-emerald-400/80"
              >
                amal@cloud:~$
              </label>
              <input
                ref={inputRef}
                id="terminal-cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help', 'ls projects', 'cd work'..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-white placeholder-zinc-600 focus:outline-none"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
