"use client";

import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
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
      className="relative overflow-hidden border-b border-white/10 bg-[#050507] pt-12 pb-20 md:pt-16 md:pb-24"
    >
      {/* Subtle neutral terminal grid + soft radial depth */}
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
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded border border-white/12 bg-[#0b0b0e] px-3.5 py-1.5 font-mono text-[11px] text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400/75" />
            </span>
            <span className="text-zinc-100">amal@cloud:~$</span>
            <span className="text-zinc-400">status --online</span>
            <span className="text-zinc-700">|</span>
            <span className="text-zinc-400">{SITE_META.location}</span>
          </div>

          <div className="mt-6 font-mono text-xs text-zinc-400">
            <span className="text-emerald-400/75">$</span> cat ./mission.txt
            <span className="animate-cursor ml-1 inline-block h-3.5 w-2 bg-zinc-200 align-middle" />
          </div>

          <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
            Making the path from{" "}
            <span className="border-b border-white/25 text-zinc-300">code</span>{" "}
            to{" "}
            <span className="text-emerald-400/90">cloud</span> feel effortless.
          </h1>

          <p className="mt-5 max-w-xl font-mono text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            I&apos;m Amal, a Cloud / DevOps Engineer focused on reliable
            releases, practical automation, and the infrastructure that helps
            teams ship with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-5 py-3 font-mono text-xs font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              <span>./explore-work</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#0b0b0e] px-5 py-3 font-mono text-xs font-medium text-zinc-200 transition-all hover:border-white/35 hover:bg-white/[0.06]"
            >
              <span>git push contact</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5 font-mono text-xs text-zinc-500">
            <span>
              <span className="text-zinc-300">01/04</span> BUILD · SHIP ·
              OPERATE
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>AWS · Azure · Docker · Kubernetes · Terraform</span>
          </div>
        </div>

        {/* Right: Animated Cloud Topology + Live Terminal */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-lg border border-white/15 bg-[#0a0a0d] shadow-2xl shadow-black/60">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101015] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
                <span className="ml-2 font-mono text-[11px] text-zinc-400">
                  tty01 — delivery-pipeline.yml
                </span>
              </div>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded border border-white/12 bg-[#070709] px-2 py-0.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-white/30"
              >
                {autoPlay ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/75" />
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
            <div className="relative border-b border-white/10 bg-[#070709] px-4 py-7">
              {/* Rotating Orbital Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-35"
              >
                <div className="animate-orbit-slow h-56 w-56 rounded-full border border-dashed border-white/20" />
                <div className="animate-orbit-reverse absolute h-72 w-72 rounded-full border border-white/10" />
              </div>

              {/* Pipeline Wire + Glowing Data Packet */}
              <div
                aria-hidden="true"
                className="relative mx-auto mb-1 hidden max-w-md sm:block"
              >
                <div className="absolute top-6 right-8 left-8 h-px bg-gradient-to-r from-transparent via-emerald-400/35 to-transparent" />
                <div className="absolute top-[22px] right-8 left-8 h-1.5 overflow-hidden">
                  <span className="animate-packet absolute top-0 h-1.5 w-10 rounded-full bg-emerald-400/75 blur-[1px]" />
                </div>
              </div>

              {/* 4 Interactive Nodes */}
              <div className="relative z-10 grid grid-cols-4 gap-2">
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
                          ? "border-emerald-400/50 bg-emerald-400/10 shadow-[0_0_20px_rgba(52,211,153,0.08)]"
                          : "border-white/10 bg-[#0c0c10] hover:border-emerald-400/30"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? "border-emerald-400/70 bg-emerald-400/90 text-zinc-950"
                            : "border-white/15 bg-[#070709] text-emerald-400/80"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="mt-2 font-mono text-[11px] font-semibold text-white">
                        {stage.label}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-500">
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
                  <span className="text-emerald-400/75">$</span>
                  <span className="text-zinc-200">{activeStage.command}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/[0.05] px-2 py-0.5 text-zinc-200">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400/75" />
                    {activeStage.status}
                  </span>
                  <span className="text-zinc-500">{activeStage.duration}</span>
                </div>
              </div>

              {/* YAML Config */}
              <div className="rounded border border-white/10 bg-[#060608] p-3 font-mono text-xs leading-6">
                {activeStage.yamlLines.map((line, i) => (
                  <div key={line.key} className="flex gap-3">
                    <span className="select-none text-zinc-600">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="text-zinc-400">{line.key}</span>{" "}
                      <span
                        className={
                          line.highlight
                            ? "font-medium text-white"
                            : "text-zinc-300"
                        }
                      >
                        {line.value}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Streaming Logs */}
              <div className="space-y-1.5 rounded border border-white/10 bg-[#07070a] p-3 font-mono text-[11px]">
                {activeStage.logs.map((log) => (
                  <div
                    key={log}
                    className="flex items-start gap-2 text-zinc-400"
                  >
                    <span className="text-emerald-400/70">→</span>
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
