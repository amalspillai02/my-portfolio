"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Command } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "./about", href: "#about" },
  { label: "./experience", href: "#experience" },
  { label: "./work", href: "#work" },
  { label: "./toolkit", href: "#toolkit" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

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
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="group flex items-center gap-3 text-sm">
            <span className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
            </span>
            <span className="inline-flex h-7 items-center gap-0.5 rounded border border-emerald-500/25 bg-[#0d0d10] px-2 font-mono text-xs text-zinc-100 transition-colors group-hover:border-emerald-400/50">
              <span className="text-emerald-400">&gt;</span>
              <span>a.</span>
              <span className="animate-cursor text-emerald-400/80">_</span>
            </span>
            <span className="font-mono text-xs text-zinc-400 transition-colors group-hover:text-zinc-200">
              {SITE_META.handle}:~ — zsh
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded px-3 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-2 rounded border border-white/12 bg-[#0d0d10] px-2.5 py-1 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-200 sm:inline-flex"
              aria-label="Open quick navigation"
            >
              <Command className="h-3 w-3 text-zinc-400" />
              <span>cmd</span>
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">
                ⌘K
              </kbd>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded border border-emerald-400/45 bg-emerald-400/15 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 transition-all hover:bg-emerald-400/25"
            >
              <span>ssh connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/15 text-zinc-300 md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#070709] px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-lg border border-white/20 bg-[#0b0b0e] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101014] px-4 py-3">
              <span className="font-mono text-xs text-zinc-300">
                <span className="text-emerald-400/75">$</span> ./jump --target
              </span>
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 hover:text-white"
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
                  className="flex w-full items-center justify-between rounded px-3.5 py-2.5 text-left font-mono text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="opacity-50">↵</span>
                </button>
              ))}
              <div className="my-2 border-t border-white/10" />
              <div className="grid grid-cols-2 gap-2 px-1 pb-1">
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-white/12 bg-[#070709] px-3 py-2 font-mono text-xs text-zinc-300 hover:border-white/30 hover:text-white"
                >
                  <span>github</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-white/12 bg-[#070709] px-3 py-2 font-mono text-xs text-zinc-300 hover:border-white/30 hover:text-white"
                >
                  <span>linkedin</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
