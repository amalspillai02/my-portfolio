"use client";

import { useEffect, useState } from "react";

const STAGES = [
  { id: "home", num: "00", label: "START" },
  { id: "about", num: "01", label: "CONTEXT" },
  { id: "experience", num: "02", label: "OPERATE" },
  { id: "work", num: "03", label: "DELIVER" },
  { id: "toolkit", num: "04", label: "TOOLCHAIN" },
  { id: "contact", num: "05", label: "CONNECT" },
];

export function PipelineRail() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateActiveStage = () => {
      rafId = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (atBottom) {
        setActiveIndex(STAGES.length - 1);
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current = 0;

      for (let i = 0; i < STAGES.length; i++) {
        const el = document.getElementById(STAGES[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveStage);
      }
    };

    updateActiveStage();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const progressPct =
    STAGES.length > 1 ? (activeIndex / (STAGES.length - 1)) * 100 : 0;

  return (
    <nav
      aria-label="Pipeline stages"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center xl:flex"
    >
      <span className="mb-3 font-mono text-[9px] tracking-[0.2em] text-zinc-500">
        TTY
      </span>

      <div className="relative flex flex-col items-center gap-5">
        {/* Track spanning exact center of first dot (top-3 = 12px) to last dot (bottom-3 = 12px) */}
        <div className="pointer-events-none absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-white/12">
          <div
            className="w-full bg-emerald-400/75 transition-all duration-300"
            style={{ height: `${progressPct}%` }}
          />
        </div>

        {STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const isDone = idx < activeIndex;
          return (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              onClick={() => setActiveIndex(idx)}
              className="group relative z-10 flex items-center"
              aria-label={`Stage ${stage.num}: ${stage.label}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span
                className={`pointer-events-none absolute right-8 rounded border border-white/15 bg-[#0b0b0e] px-2 py-0.5 font-mono text-[10px] tracking-wider whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-zinc-100 opacity-100"
                    : "translate-x-1 text-zinc-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {stage.label}
              </span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[9px] transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-emerald-400/80 bg-emerald-400/90 font-bold text-zinc-950"
                    : isDone
                      ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-300"
                      : "border-white/15 bg-[#050507] text-zinc-500 group-hover:border-emerald-400/45 group-hover:text-emerald-300"
                }`}
              >
                {isDone ? "✓" : stage.num}
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/75" />
        <span>{STAGES[activeIndex].label}</span>
      </div>
    </nav>
  );
}
