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
      className="border-b border-white/10 bg-[#050507] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-zinc-400">
              <span className="text-zinc-600">04 //</span>{" "}
              <span className="text-emerald-400/75">$</span> which devops-tools
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Tools for the work behind the work.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelected("all")}
              className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                selected === "all"
                  ? "border border-emerald-400/45 bg-emerald-400/15 font-semibold text-emerald-300"
                  : "border border-white/12 bg-[#0b0b0f] text-zinc-400 hover:border-emerald-400/30 hover:text-zinc-100"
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
                    ? "border border-emerald-400/45 bg-emerald-400/15 font-semibold text-emerald-300"
                    : "border border-white/12 bg-[#0b0b0f] text-zinc-400 hover:border-emerald-400/30 hover:text-zinc-100"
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
                className="rounded-lg border border-white/10 bg-[#0b0b0f] p-6 transition-colors hover:border-white/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] text-zinc-300">
                      {group.number} — {group.title.toUpperCase()}
                    </span>
                    <p className="mt-1.5 font-mono text-xs text-zinc-400">
                      {group.summary}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-emerald-500/20 bg-[#070709] text-emerald-400/80">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-white/10 bg-[#070709] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-all hover:border-white/35 hover:bg-white/10 hover:text-white"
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
