"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, ArrowUpRight } from "lucide-react";
import {
  EXPERIENCES,
  PROJECTS,
  SITE_META,
  TOOL_GROUPS,
} from "@/data/portfolio";

type LineTone = "muted" | "accent" | "default";

interface HistoryLine {
  text: string;
  href?: string;
  tone?: LineTone;
}

interface HistoryEntry {
  id: number;
  command: string;
  lines: HistoryLine[];
}

const TONE_CLASS: Record<LineTone, string> = {
  accent: "text-[var(--accent-text)]",
  muted: "text-[var(--text-faint)]",
  default: "text-[var(--text-secondary)]",
};

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  "kubectl get exp",
  "which tools",
  "contact",
  "theme light",
  "theme dark",
  "clear",
];

function handleThemeCommand(cmd: string): HistoryLine[] {
  const isCurrentlyLight = document.documentElement.classList.contains("light");
  let nextLight = !isCurrentlyLight;
  if (cmd === "theme light") {
    nextLight = true;
  } else if (cmd === "theme dark") {
    nextLight = false;
  }
  document.documentElement.classList.toggle("light", nextLight);
  localStorage.setItem("portfolio-theme", nextLight ? "light" : "dark");
  window.dispatchEvent(new Event("portfolio-theme-change"));
  return [
    {
      text: `Switched theme to ${nextLight ? "light" : "dark"} mode.`,
      tone: "accent",
    },
  ];
}

function handleCdCommand(target: string): HistoryLine[] {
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

function openExternalUrl(url: string, label: string): HistoryLine[] {
  window.open(url, "_blank", "noopener,noreferrer");
  return [{ text: `Opening ${label} in a new tab...`, tone: "accent" }];
}

const COMMAND_HANDLERS: Record<string, () => HistoryLine[]> = {
  help: () => [
    { text: "Available commands:", tone: "accent" },
    { text: "  whoami            — profile & current role" },
    { text: "  kubectl get exp   — work experience & education" },
    { text: "  ls projects       — list repositories (clickable)" },
    { text: "  which tools       — cloud & devops toolchain" },
    { text: "  cd <section>      — jump to about | experience | work | toolkit | contact" },
    { text: "  theme light|dark  — switch terminal theme" },
    { text: "  open github       — open GitHub profile" },
    { text: "  open linkedin     — open LinkedIn profile" },
    { text: "  open whatsapp     — open WhatsApp chat" },
    { text: "  clear             — clear terminal output" },
  ],
  whoami: () => [
    { text: `${SITE_META.name} (${SITE_META.role})`, tone: "accent" },
    { text: `Location : ${SITE_META.location}` },
    { text: "Company  : Cygnoz Pvt. Ltd." },
    {
      text: "Focus    : CI/CD, Linux, Docker, AWS/Azure, Kubernetes, Prometheus & Grafana",
      tone: "muted",
    },
  ],
  exp: () => [
    { text: "NAME                       COMPANY            PERIOD", tone: "accent" },
    ...EXPERIENCES.map((e) => ({
      text: `${e.role.padEnd(26)} ${e.company.padEnd(18)} ${e.period}`,
    })),
  ],
  projects: () => [
    { text: "drwxr-xr-x  amal  projects/", tone: "accent" },
    ...PROJECTS.map((p) => ({
      text: `  [${p.index}] ${p.title} (${p.stack.slice(0, 3).join(", ")}) ↗`,
      href: p.repoUrl,
    })),
  ],
  tools: () =>
    TOOL_GROUPS.map((g) => ({
      text: `${g.title.padEnd(18)}: ${g.tools.join(", ")}`,
    })),
  contact: () => [
    { text: `Email    : ${SITE_META.email} ↗`, href: `mailto:${SITE_META.email}`, tone: "accent" },
    { text: `Phone    : ${SITE_META.phone} ↗`, href: SITE_META.phoneHref, tone: "accent" },
    { text: "WhatsApp : wa.me/918590426995 ↗", href: SITE_META.whatsapp, tone: "accent" },
    { text: "LinkedIn : linkedin.com/in/amal-s-pillai-36344a230/ ↗", href: SITE_META.linkedin, tone: "accent" },
    { text: "GitHub   : github.com/amalspillai02 ↗", href: SITE_META.github, tone: "accent" },
  ],
  "open whatsapp": () => openExternalUrl(SITE_META.whatsapp, "WhatsApp"),
  "open github": () => openExternalUrl(SITE_META.github, "GitHub profile"),
  "open linkedin": () => openExternalUrl(SITE_META.linkedin, "LinkedIn profile"),
};

const COMMAND_ALIASES: Record<string, string> = {
  "?": "help",
  "kubectl get exp": "exp",
  experience: "exp",
  ls: "projects",
  "ls projects": "projects",
  "which tools": "tools",
  skills: "tools",
};

function runCommand(raw: string): HistoryLine[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];

  if (cmd === "theme" || cmd === "theme light" || cmd === "theme dark") {
    return handleThemeCommand(cmd);
  }
  if (cmd.startsWith("cd ")) {
    const target = cmd.replace("cd ", "").trim().replace(/^#/, "");
    return handleCdCommand(target);
  }

  const resolved = COMMAND_ALIASES[cmd] ?? cmd;
  const handler = COMMAND_HANDLERS[resolved];
  if (handler) return handler();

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
  const nextIdRef = useRef(1);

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
    const entryId = nextIdRef.current++;
    setHistory((prev) => [
      ...prev,
      { id: entryId, command: trimmed, lines },
    ]);
    setInput("");
  };

  return (
    <section
      aria-label="Interactive terminal"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-lg shadow-black/10">
          {/* Terminal Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-chrome)] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>interactive-shell — try typing a command</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] transition-colors hover:border-emerald-500/45 hover:text-[var(--accent-text)]"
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
              <p className="text-[var(--text-faint)]">
                Terminal cleared. Type{" "}
                <span className="text-[var(--accent)]">help</span> to see
                commands.
              </p>
            )}

            {history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--accent)]">amal@cloud:~$</span>
                  <span className="text-[var(--text-primary)]">
                    {entry.command}
                  </span>
                </div>
                {entry.lines.map((line) => {
                  const lineKey = `${entry.id}-${line.text}`;
                  if (line.href) {
                    const isExternal = line.href.startsWith("http");
                    return (
                      <a
                        key={lineKey}
                        href={line.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-1 whitespace-pre-wrap text-[var(--accent-text)] hover:underline"
                      >
                        <span>{line.text}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </a>
                    );
                  }
                  const toneClass = TONE_CLASS[line.tone ?? "default"];
                  return (
                    <div
                      key={lineKey}
                      className={`whitespace-pre-wrap ${toneClass}`}
                    >
                      {line.text}
                    </div>
                  );
                })}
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
                className="shrink-0 text-[var(--accent)]"
              >
                amal@cloud:~$
              </label>
              <input
                id="terminal-cli-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help', 'ls projects', 'theme light'..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
