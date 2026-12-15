"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Command,
  CloudSun,
  CloudMoon,
} from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "./about", href: "#about" },
  { label: "./experience", href: "#experience" },
  { label: "./work", href: "#work" },
  { label: "./toolkit", href: "#toolkit" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("portfolio-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("light");
}

function getThemeServerSnapshot() {
  return false;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const isLight = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const light = saved === "light";
    if (document.documentElement.classList.contains("light") !== light) {
      document.documentElement.classList.toggle("light", light);
      window.dispatchEvent(new Event("portfolio-theme-change"));
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("portfolio-theme", next ? "light" : "dark");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpTo = (href: string) => {
    setCmdOpen(false);
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="group flex items-center gap-3 text-sm">
            <span className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/15" />
            </span>
            <span className="inline-flex h-7 items-center gap-0.5 rounded border border-emerald-500/30 bg-[var(--bg-card-2)] px-2 font-mono text-xs text-[var(--text-primary)] transition-colors group-hover:border-emerald-500/60">
              <span className="text-[var(--accent)]">&gt;</span>
              <span>a.</span>
              <span className="animate-cursor text-[var(--accent)]">_</span>
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
              {SITE_META.handle}:~ — zsh
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded px-3 py-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-card-2)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              title={isLight ? "Dark theme" : "Light theme"}
            >
              {isLight ? (
                <CloudMoon className="h-4 w-4 text-[var(--accent)]" />
              ) : (
                <CloudSun className="h-4 w-4 text-[var(--accent)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-card-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
              aria-label="Open quick navigation"
            >
              <Command className="h-3 w-3" />
              <span>cmd</span>
              <kbd className="rounded bg-[var(--bg-inset)] px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded border border-emerald-500/45 bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-text)] transition-all hover:opacity-90"
            >
              <span>ssh connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {cmdOpen && (
        <dialog
          open
          aria-modal="true"
          aria-label="Quick navigation"
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-w-none items-start justify-center border-0 bg-transparent px-4 pt-24"
        >
          <button
            type="button"
            aria-label="Close quick navigation"
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 cursor-default bg-black/70 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-chrome)] px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">$</span> ./jump --target
              </span>
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                ESC
              </button>
            </div>
            <div className="p-2">
              {[
                { label: "00 · cd ~/start", href: "#home" },
                { label: "01 · whoami --profile", href: "#about" },
                { label: "02 · kubectl get experience", href: "#experience" },
                { label: "03 · ls ./projects", href: "#work" },
                { label: "04 · which devops-tools", href: "#toolkit" },
                { label: "05 · git push contact", href: "#contact" },
              ].map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => jumpTo(item.href)}
                  className="flex w-full items-center justify-between rounded px-3.5 py-2.5 text-left font-mono text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <span className="opacity-50">↵</span>
                </button>
              ))}
              <div className="my-2 border-t border-[var(--border-subtle)]" />
              <div className="grid grid-cols-2 gap-2 px-1 pb-1">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.phoneHref}
                  className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>whatsapp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>github</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>linkedin</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
