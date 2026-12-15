"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Radar, Search, RotateCcw, BookOpen } from "lucide-react";
import { EXPERIENCES, EDUCATION, OPS_LOOP } from "@/data/portfolio";

const OPS_ICONS = [Radar, Search, RotateCcw, BookOpen];

export function ExperienceSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % OPS_LOOP.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              <span className="text-[var(--text-faint)]">02 //</span>{" "}
              <span className="text-[var(--accent)]">$</span> kubectl get
              experience
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Experience that keeps things moving.
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-faint)]">
            LEARN BY BUILDING · GROW BY OPERATING
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.role}
              className="group relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all hover:border-[var(--border-strong)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                        exp.isCurrent
                          ? "border border-emerald-500/35 bg-[var(--accent-soft)] text-[var(--accent-text)]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)]"
                      }`}
                    >
                      {exp.isCurrent && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      )}
                      {exp.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-mono text-xl font-semibold text-[var(--text-primary)]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {exp.company}{" "}
                    <span className="text-[var(--text-faint)]">
                      · {exp.location}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:max-w-xs sm:justify-end">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {exp.summary}
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-mono text-xs leading-relaxed text-[var(--text-muted)]"
                  >
                    <span className="mt-0.5 text-[var(--accent)]">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Foundations / Education */}
        <div className="mt-6 grid gap-4">
          {EDUCATION.map((edu) => (
            <div
              key={edu.title}
              className="flex items-start gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[var(--text-faint)]">
                  {edu.period}
                </p>
                <h4 className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {edu.title}
                </h4>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Animated Operations Loop */}
        <div className="mt-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent)]">$</span> watch -n 3
                ./ops-loop.sh
              </span>
              <h3 className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                Incident &amp; Operations Loop
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-faint)]">
              {autoCycle ? "AUTO-CYCLING · CLICK TO LOCK" : "STAGE LOCKED"}
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OPS_LOOP.map((step, idx) => {
              const Icon = OPS_ICONS[idx];
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    setAutoCycle(false);
                  }}
                  className={`relative flex flex-col overflow-hidden rounded border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-emerald-500/50 bg-[var(--accent-soft)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-inset)] hover:border-emerald-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {step.number}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isActive
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-faint)]"
                      }`}
                    />
                  </div>
                  <h4 className="mt-3 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              <span className="mr-2 font-semibold text-[var(--text-primary)]">
                [{OPS_LOOP[activeStep].title.toUpperCase()}]
              </span>
              {OPS_LOOP[activeStep].detail}
            </p>
            <span className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-text)]">
              {OPS_LOOP[activeStep].signal}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
