"use client";

import { useEffect, useRef, useState } from "react";

const TABS = [
  { id: "home", label: "0:home" },
  { id: "about", label: "1:about" },
  { id: "experience", label: "2:exp" },
  { id: "work", label: "3:work" },
  { id: "toolkit", label: "4:tools" },
  { id: "contact", label: "5:contact" },
];

export function TmuxStatusBar() {
  const [activeId, setActiveId] = useState("home");
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let rafId = 0;

    const updateActiveTab = () => {
      rafId = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (atBottom) {
        setActiveId(TABS.at(-1)?.id ?? "contact");
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current = TABS[0].id;

      for (const tab of TABS) {
        const el = document.getElementById(tab.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = tab.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveTab);
      }
    };

    updateActiveTab();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const container = tabListRef.current;
    const tabEl = tabRefs.current[activeId];
    if (!container || !tabEl) return;

    const targetLeft =
      tabEl.offsetLeft - container.clientWidth / 2 + tabEl.offsetWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeId]);

  return (
    <nav
      aria-label="Terminal window tabs"
      className="fixed inset-x-0 bottom-0 z-40 overflow-x-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-tmux)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4 sm:pr-44 font-mono text-[11px]">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="shrink-0 rounded-sm bg-emerald-400/85 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950">
            [0] amal
          </span>

          <div
            ref={tabListRef}
            className="no-scrollbar relative flex min-w-0 flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <a
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  href={`#${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 rounded-sm px-2 py-0.5 transition-colors ${
                    isActive
                      ? "bg-[var(--accent-soft)] text-[var(--accent-text)]"
                      : "text-[var(--text-faint)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                  {isActive ? "*" : ""}
                </a>
              );
            })}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-3 text-[10px] text-[var(--text-faint)] sm:flex">
          <span>zsh</span>
          <span className="opacity-40">|</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--accent-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>tty01</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
