"use client";

import { useEffect, useState } from "react";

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

  return (
    <nav
      aria-label="Terminal window tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-tmux)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4 font-mono text-[11px]">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="shrink-0 rounded-sm bg-emerald-400/85 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950">
            [0] amal@cloud
          </span>

          <div className="flex items-center gap-1">
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <a
                  key={tab.id}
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

        <div className="hidden items-center gap-3 text-[10px] text-[var(--text-faint)] sm:flex">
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
