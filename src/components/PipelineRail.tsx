"use client";

import { useEffect, useRef, useState } from "react";

const STAGES = [
  { id: "home", num: "00", label: "START" },
  { id: "about", num: "01", label: "CONTEXT" },
  { id: "experience", num: "02", label: "OPERATE" },
  { id: "work", num: "03", label: "DELIVER" },
  { id: "toolkit", num: "04", label: "TOOLCHAIN" },
  { id: "contact", num: "05", label: "CONNECT" },
];

const STEP_PX = 44; // 24px node + 20px gap
const TOP_OFFSET = 12; // half of 24px node
const TRUNK_X = 36;

interface BranchColor {
  stroke: string;
  glow: string;
  text: string;
  activeNode: string;
  originNode: string;
  dot: string;
}

const BRANCH_COLORS: BranchColor[] = [
  {
    stroke: "#38bdf8",
    glow: "rgba(56,189,248,0.85)",
    text: "text-sky-400",
    activeNode:
      "scale-110 border-sky-400 bg-sky-400 font-bold text-zinc-950 shadow-[0_0_12px_rgba(56,189,248,0.65)]",
    originNode:
      "border-sky-400/75 bg-[var(--bg-canvas)] text-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.45)]",
    dot: "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]",
  },
  {
    stroke: "#a78bfa",
    glow: "rgba(167,139,250,0.85)",
    text: "text-violet-400",
    activeNode:
      "scale-110 border-violet-400 bg-violet-400 font-bold text-zinc-950 shadow-[0_0_12px_rgba(167,139,250,0.65)]",
    originNode:
      "border-violet-400/75 bg-[var(--bg-canvas)] text-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.45)]",
    dot: "bg-violet-400 shadow-[0_0_6px_rgba(167,139,250,0.8)]",
  },
  {
    stroke: "#fbbf24",
    glow: "rgba(251,191,36,0.85)",
    text: "text-amber-400",
    activeNode:
      "scale-110 border-amber-400 bg-amber-400 font-bold text-zinc-950 shadow-[0_0_12px_rgba(251,191,36,0.65)]",
    originNode:
      "border-amber-400/75 bg-[var(--bg-canvas)] text-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.45)]",
    dot: "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]",
  },
  {
    stroke: "#fb7185",
    glow: "rgba(251,113,133,0.85)",
    text: "text-rose-400",
    activeNode:
      "scale-110 border-rose-400 bg-rose-400 font-bold text-zinc-950 shadow-[0_0_12px_rgba(251,113,133,0.65)]",
    originNode:
      "border-rose-400/75 bg-[var(--bg-canvas)] text-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.45)]",
    dot: "bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.8)]",
  },
  {
    stroke: "#22d3ee",
    glow: "rgba(34,211,238,0.85)",
    text: "text-cyan-400",
    activeNode:
      "scale-110 border-cyan-400 bg-cyan-400 font-bold text-zinc-950 shadow-[0_0_12px_rgba(34,211,238,0.65)]",
    originNode:
      "border-cyan-400/75 bg-[var(--bg-canvas)] text-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.45)]",
    dot: "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]",
  },
];

interface JumpBranch {
  from: number;
  to: number;
  key: number;
  colorIdx: number;
}

function getNodeClassName(
  isActive: boolean,
  targetBranchColor: BranchColor | null,
  originBranchColor: BranchColor | null,
  isDone: boolean,
): string {
  if (isActive && targetBranchColor) {
    return targetBranchColor.activeNode;
  }
  if (isActive) {
    return "scale-110 border-emerald-500/80 bg-emerald-400/90 font-bold text-zinc-950";
  }
  if (originBranchColor) {
    return originBranchColor.originNode;
  }
  if (isDone) {
    return "border-emerald-500/45 bg-[var(--accent-soft)] text-[var(--accent-text)]";
  }
  return "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-faint)] group-hover:border-emerald-500/50 group-hover:text-[var(--accent)]";
}

function getCurrentStageIndex(): number {
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 8;
  if (atBottom) return STAGES.length - 1;

  const triggerLine = window.innerHeight * 0.45;
  let current = 0;
  for (let i = 0; i < STAGES.length; i++) {
    const el = document.getElementById(STAGES[i].id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= triggerLine) {
      current = i;
    }
  }
  return current;
}

function buildBranchPath(from: number, to: number, laneIndex: number): string {
  const y1 = TOP_OFFSET + from * STEP_PX;
  const y2 = TOP_OFFSET + to * STEP_PX;
  const dir = y2 > y1 ? 1 : -1;
  const curveOffset = Math.min(22, Math.abs(y2 - y1) / 2);
  const branchX = 12 - (laneIndex % 3) * 5;
  return `M ${TRUNK_X} ${y1} C ${branchX} ${y1}, ${branchX} ${y1 + dir * curveOffset}, ${branchX} ${y1 + dir * curveOffset} L ${branchX} ${y2 - dir * curveOffset} C ${branchX} ${y2 - dir * curveOffset}, ${branchX} ${y2}, ${TRUNK_X} ${y2}`;
}

export function PipelineRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const [trunkSegments, setTrunkSegments] = useState<Set<number>>(
    () => new Set(),
  );
  const [branches, setBranches] = useState<JumpBranch[]>([]);

  const activeRef = useRef(0);
  const pendingTargetRef = useRef<{ index: number; expiresAt: number } | null>(
    null,
  );
  const branchKeyRef = useRef(1);
  const branchColorRef = useRef(0);

  const recordTransition = (fromIdx: number, toIdx: number) => {
    setVisited((prev) => {
      const next = new Set(prev);
      next.add(fromIdx);
      next.add(toIdx);
      return next;
    });

    if (Math.abs(toIdx - fromIdx) === 1) {
      const segIdx = Math.min(fromIdx, toIdx);
      setTrunkSegments((prev) => {
        const next = new Set(prev);
        next.add(segIdx);
        return next;
      });
    } else if (Math.abs(toIdx - fromIdx) > 1) {
      const colorIdx = branchColorRef.current % BRANCH_COLORS.length;
      branchColorRef.current += 1;
      setBranches((prev) => [
        ...prev,
        { from: fromIdx, to: toIdx, key: branchKeyRef.current++, colorIdx },
      ]);
    }
  };

  const triggerJump = (fromIdx: number, toIdx: number) => {
    recordTransition(fromIdx, toIdx);
    pendingTargetRef.current = { index: toIdx, expiresAt: Date.now() + 1400 };
    activeRef.current = toIdx;
    setActiveIndex(toIdx);
  };

  useEffect(() => {
    let rafId = 0;

    const updateActiveStage = () => {
      rafId = 0;
      const nextIndex = getCurrentStageIndex();

      const pending = pendingTargetRef.current;
      if (pending) {
        if (nextIndex === pending.index || Date.now() >= pending.expiresAt) {
          pendingTargetRef.current = null;
        } else {
          return;
        }
      }

      if (nextIndex !== activeRef.current) {
        recordTransition(activeRef.current, nextIndex);
        activeRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveStage);
      }
    };

    const onDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href")?.slice(1);
      if (!hash) return;
      const targetIdx = STAGES.findIndex((s) => s.id === hash);
      if (targetIdx >= 0 && targetIdx !== activeRef.current) {
        triggerJump(activeRef.current, targetIdx);
      }
    };

    updateActiveStage();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("click", onDocumentClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  const latestBranch = branches.at(-1) ?? null;
  const isOnBranchTarget = latestBranch?.to === activeIndex;
  const activeBranchColor =
    isOnBranchTarget && latestBranch
      ? BRANCH_COLORS[latestBranch.colorIdx]
      : null;
  const svgHeight = TOP_OFFSET * 2 + (STAGES.length - 1) * STEP_PX;

  return (
    <nav
      aria-label="Pipeline stages"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end xl:flex"
    >
      <span
        className={`mb-3 font-mono text-[9px] tracking-[0.16em] ${
          activeBranchColor ? activeBranchColor.text : "text-[var(--text-faint)]"
        }`}
      >
        {isOnBranchTarget && latestBranch
          ? `git:${STAGES[latestBranch.from].num}→${STAGES[latestBranch.to].num}`
          : "git:main"}
      </span>

      <div className="relative flex items-start">
        <svg
          width="48"
          height={svgHeight}
          viewBox={`0 0 48 ${svgHeight}`}
          className="pointer-events-none absolute top-0 right-0 overflow-visible"
          aria-hidden="true"
        >
          {/* Main trunk background (ends inside last node) */}
          <line
            x1={TRUNK_X}
            y1={TOP_OFFSET}
            x2={TRUNK_X}
            y2={svgHeight - TOP_OFFSET - 4}
            stroke="var(--trunk-line)"
            strokeWidth="1.5"
          />

          {/* Only sequentially traversed trunk segments turn emerald */}
          {Array.from(trunkSegments).map((segIdx) => (
            <line
              key={`trunk-${segIdx}`}
              x1={TRUNK_X}
              y1={TOP_OFFSET + segIdx * STEP_PX}
              x2={TRUNK_X}
              y2={TOP_OFFSET + (segIdx + 1) * STEP_PX}
              stroke="var(--accent)"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              className="transition-all duration-300"
            />
          ))}

          {/* Distinct-color curved Git branch lines for each jump */}
          {branches.map((branch, laneIndex) => {
            const color = BRANCH_COLORS[branch.colorIdx];
            return (
              <path
                key={branch.key}
                d={buildBranchPath(branch.from, branch.to, laneIndex)}
                fill="none"
                stroke={color.stroke}
                strokeWidth="2"
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 6px ${color.glow})` }}
                className="animate-git-branch"
              />
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-5">
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const originBranch = branches.findLast((b) => b.from === idx);
            const originBranchColor = originBranch
              ? BRANCH_COLORS[originBranch.colorIdx]
              : null;
            const isDone = !isActive && visited.has(idx);
            const nodeClass = getNodeClassName(
              isActive,
              activeBranchColor,
              originBranchColor,
              isDone,
            );

            return (
              <a
                key={stage.id}
                href={`#${stage.id}`}
                onClick={() => triggerJump(activeIndex, idx)}
                className="group relative flex items-center"
                aria-label={`Stage ${stage.num}: ${stage.label}`}
                aria-current={isActive ? "step" : undefined}
              >
                <span
                  className={`pointer-events-none absolute right-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] tracking-wider whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "translate-x-0 text-[var(--text-primary)] opacity-100"
                      : "translate-x-1 text-[var(--text-muted)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {stage.label}
                </span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[9px] transition-all duration-300 ${nodeClass}`}
                >
                  {isDone ? "✓" : stage.num}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-[var(--text-muted)]">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            activeBranchColor ? activeBranchColor.dot : "bg-[var(--accent)]"
          }`}
        />
        <span>{STAGES[activeIndex].label}</span>
      </div>
    </nav>
  );
}
