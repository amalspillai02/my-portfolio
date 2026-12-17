"use client";

import { useState, useEffect } from "react";
import {
  ArrowDown,
  FileText,
  GitCommitHorizontal,
  Hammer,
  Container,
  Cloud,
  CheckCircle2,
  Play,
  Pause,
} from "lucide-react";
import { PIPELINE_STAGES, SITE_META } from "@/data/portfolio";

const STAGE_ICONS = [GitCommitHorizontal, Hammer, Container, Cloud];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const activeStage = PIPELINE_STAGES[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-12 pb-20 md:pt-16 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="bg-terminal-grid animate-grid-drift pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Terminal Copy */}
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="text-[var(--text-primary)]">amal@cloud:~$</span>
            <span className="text-[var(--text-muted)]">status --online</span>
            <span className="text-[var(--text-faint)]">|</span>
            <span className="text-[var(--text-muted)]">
              {SITE_META.location}
            </span>
          </div>

          <div className="mt-6 font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent)]">$</span> cat ./mission.txt
            <span className="animate-cursor ml-1 inline-block h-3.5 w-2 bg-[var(--text-primary)] align-middle" />
          </div>

          <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            Making the path from{" "}
            <span className="border-b border-[var(--border-strong)] text-[var(--text-secondary)]">
              code
            </span>{" "}
            to <span className="text-[var(--accent)]">cloud</span> feel
            effortless.
          </h1>

          <p className="mt-5 max-w-xl font-mono text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
            I&apos;m Amal, a Junior Cloud Engineer focused on reliable releases,
            practical automation, and the infrastructure that helps teams ship
            with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-5 py-3 font-mono text-xs font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              <span>cd ~/case-studies</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={SITE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-all hover:bg-[var(--bg-elevated)]"
            >
              <FileText className="h-4 w-4 text-[var(--accent)]" />
              <span>cat resume.pdf</span>
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)] pt-5 font-mono text-xs text-[var(--text-faint)]">
            <span>
              <span className="text-[var(--text-secondary)]">01/04</span> BUILD
              · SHIP · OPERATE
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-subtle)] sm:inline-block" />
            <span>AWS · Azure · Docker · Kubernetes · Terraform</span>
          </div>
        </div>

        {/* Right: Animated Cloud Topology + Live Terminal */}
        <div className="min-w-0 lg:col-span-6">
          <div className="relative overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-xl shadow-black/15">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-chrome)] px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-500/40" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-500/25" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-500/15" />
                <span className="ml-2 truncate font-mono text-[11px] text-[var(--text-muted)]">
                  tty01 — delivery-pipeline.yml
                </span>
              </div>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)]"
              >
                {autoPlay ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <Pause className="h-2.5 w-2.5" />
                    <span>LIVE</span>
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5" />
                    <span>PAUSED</span>
                  </>
                )}
              </button>
            </div>

            {/* Animated Orbital Cloud Topology + Streaming Packet Wire */}
            <div className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-45"
              >
                <div className="animate-orbit-slow h-56 w-56 rounded-full border border-dashed border-[var(--border-strong)]" />
                <div className="animate-orbit-reverse absolute h-72 w-72 rounded-full border border-[var(--border-subtle)]" />
              </div>

              <div
                aria-hidden="true"
                className="relative mx-auto mb-1 hidden max-w-md sm:block"
              >
                <div className="via-emerald-400/35 absolute top-6 right-8 left-8 h-px bg-gradient-to-r from-transparent to-transparent" />
                <div className="absolute top-[22px] right-8 left-8 h-1.5 overflow-hidden">
                  <span className="animate-packet absolute top-0 h-1.5 w-10 rounded-full bg-[var(--accent)] blur-[1px]" />
                </div>
              </div>

              {/* 4 Interactive Nodes */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-2">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const Icon = STAGE_ICONS[idx];
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setAutoPlay(false);
                      }}
                      style={{ animationDelay: `${idx * 0.45}s` }}
                      className={`animate-float-node group flex flex-col items-center rounded border p-2.5 text-center transition-all ${
                        isActive
                          ? "border-emerald-500/50 bg-[var(--accent-soft)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-emerald-500/30"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? "border-emerald-500/70 bg-emerald-400/90 text-zinc-950"
                            : "border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--accent)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="mt-2 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                        {stage.label}
                      </span>
                      <span className="font-mono text-[9px] text-[var(--text-faint)]">
                        {stage.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Terminal Output */}
            <div className="space-y-3.5 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--accent)]">$</span>
                  <span className="text-[var(--text-primary)]">
                    {activeStage.command}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[var(--text-secondary)]">
                    <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" />
                    {activeStage.status}
                  </span>
                  <span className="text-[var(--text-faint)]">
                    {activeStage.duration}
                  </span>
                </div>
              </div>

              {/* YAML Config */}
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs leading-6">
                {activeStage.yamlLines.map((line, i) => (
                  <div key={line.key} className="flex gap-3">
                    <span className="select-none text-[var(--text-faint)]">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="text-[var(--text-muted)]">
                        {line.key}
                      </span>{" "}
                      <span
                        className={
                          line.highlight
                            ? "font-medium text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)]"
                        }
                      >
                        {line.value}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Streaming Logs */}
              <div className="space-y-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3 font-mono text-[11px]">
                {activeStage.logs.map((log) => (
                  <div
                    key={log}
                    className="flex items-start gap-2 text-[var(--text-muted)]"
                  >
                    <span className="text-[var(--accent)]">→</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
