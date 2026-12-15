"use client";

import { useState } from "react";
import { Cloud, GitPullRequest, Server, Activity, Share2 } from "lucide-react";
import { TOOL_GROUPS } from "@/data/portfolio";

const GROUP_ICONS: Record<string, typeof Cloud> = {
  cloud: Cloud,
  delivery: GitPullRequest,
  platforms: Server,
  observe: Activity,
  workflows: Share2,
};

export function ToolkitSection() {
  const [selected, setSelected] = useState<string>("all");

  const visibleGroups =
    selected === "all"
      ? TOOL_GROUPS
      : TOOL_GROUPS.filter((group) => group.id === selected);

  return (
    <section
      id="toolkit"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              <span className="text-[var(--text-faint)]">04 //</span>{" "}
              <span className="text-[var(--accent)]">$</span> which devops-tools
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Tools for the work behind the work.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelected("all")}
              className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                selected === "all"
                  ? "border border-emerald-500/45 bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-emerald-500/35 hover:text-[var(--text-primary)]"
              }`}
            >
              --all
            </button>
            {TOOL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelected(group.id)}
                className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                  selected === group.id
                    ? "border border-emerald-500/45 bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-emerald-500/35 hover:text-[var(--text-primary)]"
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {visibleGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Cloud;
            return (
              <div
                key={group.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {group.number} — {group.title.toUpperCase()}
                    </span>
                    <p className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">
                      {group.summary}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-emerald-500/25 bg-[var(--bg-inset)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
