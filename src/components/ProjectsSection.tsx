"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  GitBranch,
  ShieldAlert,
  CheckCircle2,
  Lightbulb,
  Workflow,
  ChevronLeft,
  ChevronRight,
  Lock,
} from "lucide-react";
import { CASE_STUDIES, OTHER_WORK, PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectVisual({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "pipeline") {
    return (
      <div className="relative flex h-40 w-full max-w-full items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3 sm:p-4">
        <div className="bg-terminal-grid animate-grid-drift absolute inset-0 opacity-80" />
        <div className="relative w-full max-w-full overflow-x-auto">
          <div className="relative mx-auto flex w-full min-w-0 max-w-sm items-center justify-between gap-1 sm:gap-1.5">
            <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-px -translate-y-1/2 bg-emerald-500/25" />
            <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-1.5 -translate-y-1/2 overflow-hidden">
              <span className="animate-packet absolute top-0 h-1.5 w-10 rounded-full bg-[var(--accent)] blur-[1px]" />
            </div>
            {["GIT", "JENKINS", "DOCKER", "EKS"].map((node, idx) => (
              <div
                key={node}
                style={{ animationDelay: `${idx * 0.4}s` }}
                className="animate-float-node relative z-10 shrink-0 rounded border border-emerald-500/35 bg-[var(--bg-card)] px-2 py-1.5 font-mono text-[10px] font-medium text-[var(--accent-text)] sm:px-2.5 sm:py-2 sm:text-[11px]"
              >
                {node}
              </div>
            ))}
          </div>
        </div>
        <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-[var(--text-faint)]">
          BUILD → TEST → DEPLOY → OBSERVE
        </span>
      </div>
    );
  }

  if (type === "terraform") {
    return (
      <div className="relative flex h-40 w-full max-w-full flex-col justify-between overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3 sm:p-4">
        <div className="flex justify-end">
          <span className="animate-orbit-slow flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] font-mono text-[9px] text-[var(--text-muted)]">
            IaC
          </span>
        </div>
        <div className="relative flex items-center justify-center gap-2 pb-2 sm:gap-3">
          {[
            { name: "VPC", sub: "network" },
            { name: "EKS", sub: "compute", active: true },
            { name: "APP", sub: "workloads" },
          ].map((block, i) => (
            <div key={block.name} className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div
                style={{ animationDelay: `${i * 0.5}s` }}
                className={`animate-float-node rounded border px-3 py-2 text-center font-mono sm:px-4 sm:py-2.5 ${
                  block.active
                    ? "border-emerald-500/45 bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                }`}
              >
                <div className="text-[11px] font-semibold sm:text-xs">
                  {block.name}
                </div>
                <div className="mt-0.5 text-[9px] text-[var(--text-faint)] sm:text-[10px]">
                  {block.sub}
                </div>
              </div>
              {i < 2 && (
                <div className="h-px w-3 shrink-0 bg-[var(--border-strong)] sm:w-5" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "ansible") {
    return (
      <div className="relative flex h-40 items-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-6 py-4">
        <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-emerald-500/[0.08] to-transparent" />
        <div className="relative font-mono text-xs leading-relaxed text-[var(--text-muted)]">
          <div>
            <span className="text-[var(--text-primary)]">- name:</span>{" "}
            configure web
          </div>
          <div className="pl-2 text-[var(--text-faint)]">
            hosts: webservers
          </div>
          <div className="pl-2 text-[var(--text-faint)]">roles: [apache]</div>
          <div className="pl-2 text-[var(--text-primary)]">
            handlers: restart{" "}
            <span className="text-[10px] text-[var(--accent)]">[CHANGED]</span>
          </div>
        </div>
        <div className="absolute right-4 bottom-3 text-right font-mono text-[10px] leading-tight text-[var(--text-faint)]">
          <div>IDEMPOTENT</div>
          <div className="text-[var(--text-secondary)]">BY DESIGN</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
      <svg
        viewBox="0 0 240 60"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 opacity-30"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 30 L55 30 L68 10 L80 50 L92 22 L102 30 L145 30 L158 12 L170 46 L182 24 L192 30 L240 30"
          stroke="var(--ekg-stroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ekg"
        />
      </svg>

      <div className="relative flex items-center justify-center">
        <span className="animate-pulse-ring absolute h-24 w-24 rounded-full border border-emerald-500/35" />
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-emerald-500/40 bg-[var(--bg-card)]/90 text-center">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="mt-1.5 font-mono text-[9px] leading-tight text-[var(--text-primary)]">
            SERVICE
            <br />
            HEALTH
          </span>
        </div>
      </div>
      <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-[var(--text-faint)]">
        METRICS IN · SIGNAL OUT
      </span>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const readerRef = useRef<HTMLElement>(null);
  const activeCase = CASE_STUDIES[selectedIndex];

  const selectCase = (idx: number) => {
    setSelectedIndex(idx);
    if (window.innerWidth >= 1024) {
      readerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      readerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const prevIndex =
    selectedIndex === 0 ? CASE_STUDIES.length - 1 : selectedIndex - 1;
  const nextIndex =
    selectedIndex === CASE_STUDIES.length - 1 ? 0 : selectedIndex + 1;

  const goPrev = () => selectCase(prevIndex);
  const goNext = () => selectCase(nextIndex);

  return (
    <section
      id="work"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              <span className="text-[var(--text-faint)]">03 //</span>{" "}
              <span className="text-[var(--accent)]">$</span> ls
              ./case-studies/
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Production case studies.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            {CASE_STUDIES.length} anonymized production studies across edge
            security, networking, CI/CD, and observability.
          </p>
        </div>

        {/* Mobile-only sticky quick-switcher bar */}
        <div className="sticky top-14 z-20 -mx-6 mt-8 border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 px-6 py-2.5 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-2 overflow-x-auto">
            {CASE_STUDIES.map((cs, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={`mobile-${cs.index}`}
                  type="button"
                  onClick={() => selectCase(idx)}
                  className={`shrink-0 rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "border-emerald-500/50 bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                  }`}
                >
                  {cs.index}
                </button>
              );
            })}
            <span className="ml-auto shrink-0 font-mono text-[10px] text-[var(--text-faint)]">
              {activeCase.index}/{CASE_STUDIES.length}
            </span>
          </div>
        </div>

        {/* 2-Pane Spacious Case Study Reader */}
        <div className="mt-6 grid gap-6 lg:mt-12 lg:h-[560px] lg:grid-cols-12">
          {/* Left Pane: 5 Case Studies */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-4 lg:flex lg:h-full lg:flex-col lg:overflow-y-auto lg:pr-1">
            {CASE_STUDIES.map((cs, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={cs.index}
                  type="button"
                  onClick={() => selectCase(idx)}
                  className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? "border-emerald-500/50 bg-[var(--accent-soft)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 font-mono text-xs font-semibold ${
                      isActive
                        ? "text-[var(--accent-text)]"
                        : "text-[var(--text-faint)]"
                    }`}
                  >
                    {cs.index}
                  </span>
                  <div className="min-w-0">
                    <div className="line-clamp-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {cs.title}
                    </div>
                    <div className="mt-1 truncate font-mono text-[10px] text-[var(--text-faint)]">
                      {cs.tag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Pane: Full Detail Reader */}
          <article
            ref={readerRef}
            className="flex scroll-mt-28 flex-col justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-8 lg:h-full lg:scroll-mt-0 lg:overflow-y-auto"
          >
            <div className="space-y-5">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <span className="font-mono text-xs text-[var(--accent)]">
                  CASE {activeCase.index} / {CASE_STUDIES.length} ·{" "}
                  {activeCase.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous case study"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next case study"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Title + Overview */}
              <div>
                <h3 className="font-mono text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  {activeCase.title}
                </h3>
                <p className="mt-3 font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {activeCase.overview}
                </p>
              </div>

              {/* Architecture / Workflow */}
              <div className="flex items-start gap-2.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                <Workflow className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>{activeCase.workflow}</span>
              </div>

              {/* Problem */}
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>PROBLEM</span>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                  {activeCase.problem}
                </p>
              </div>

              {/* Constraints (when present) */}
              {activeCase.constraints && (
                <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                    <Lock className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>CONSTRAINTS</span>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {activeCase.constraints.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]"
                      >
                        <span className="mt-0.5 text-[var(--accent)]">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Engineering approach / Investigation */}
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  {activeCase.stepsLabel}
                </div>
                <ul className="mt-3 space-y-2.5">
                  {activeCase.steps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 font-mono text-xs leading-relaxed text-[var(--text-muted)]"
                    >
                      <span className="mt-0.5 text-[var(--accent)]">&gt;</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fix (when present) */}
              {activeCase.fix && (
                <div className="rounded border border-emerald-500/25 bg-[var(--accent-soft)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                  <span className="font-semibold text-[var(--accent-text)]">
                    FIX:{" "}
                  </span>
                  {activeCase.fix}
                </div>
              )}

              {/* Measured outcome */}
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase text-[var(--accent-text)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>MEASURED OUTCOME</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {activeCase.results.map((metric) => (
                    <div
                      key={metric}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              </div>

              {/* Lessons */}
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                  <Lightbulb className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>LESSONS</span>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                  {activeCase.lessons}
                </p>
              </div>
            </div>

            {/* Footer Stack + Prev / Next Navigation */}
            <div className="mt-6 space-y-5 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {activeCase.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev ({CASE_STUDIES[prevIndex].index})</span>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded border border-emerald-500/45 bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs font-medium text-[var(--accent-text)] transition-all hover:opacity-90"
                >
                  <span>
                    Next Case Study ({CASE_STUDIES[nextIndex].index})
                  </span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Other work */}
        <div className="mt-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7">
          <div className="font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent)]">$</span> cat ./other-work.txt
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {OTHER_WORK.map((item) => (
              <div
                key={item.title}
                className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4"
              >
                <h3 className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lab & Open-Source Repositories */}
        <div className="mt-16 border-t border-[var(--border-subtle)] pt-14">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent)]">$</span> ls ./lab-repos
              </span>
              <h3 className="mt-2 font-mono text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                Lab &amp; open-source repositories
              </h3>
            </div>
            <p className="font-mono text-xs text-[var(--text-faint)]">
              Hands-on IaC, CI/CD, and monitoring builds on GitHub.
            </p>
          </div>

          <div className="mt-8 grid min-w-0 gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <a
                key={project.title}
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-6"
              >
                <div className="min-w-0">
                  <div className="mb-4 flex min-w-0 items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="min-w-0 truncate text-[var(--text-muted)]">
                      {project.index} / {project.category}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[var(--text-faint)] transition-colors group-hover:text-[var(--text-primary)]">
                      <GitBranch className="h-3 w-3" />
                      <span>open repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <ProjectVisual type={project.visualType} />

                  <h4 className="mt-5 font-mono text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
