"use client";

import { ArrowUpRight, ArrowUp, Check, Copy } from "lucide-react";
import { useState } from "react";
import { SITE_META } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.linkedin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#08080b] pt-20 pb-14 md:pt-24"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0d0d11]">
          {/* Terminal titlebar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121217] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
              <span className="ml-2 font-mono text-[11px] text-zinc-400">
                05 // <span className="text-emerald-400/75">$</span> git push
                contact
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/75" />
              READY FOR CONNECTION
            </span>
          </div>

          <div className="p-8 sm:p-12 md:p-14">
            <h2 className="max-w-2xl font-mono text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              Let&apos;s build a{" "}
              <span className="text-emerald-400/90">steadier</span> way forward.
            </h2>

            <p className="mt-5 max-w-xl font-mono text-sm leading-relaxed text-zinc-400">
              Open to conversations about Cloud / DevOps opportunities, platform
              engineering, and making software delivery more dependable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-5 py-3 font-mono text-xs font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#070709] px-5 py-3 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/[0.06]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>

              <button
                type="button"
                onClick={copyLinkedIn}
                className="inline-flex items-center gap-2 rounded border border-white/10 bg-[#070709] px-4 py-3 font-mono text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400/80" />
                    <span className="text-zinc-200">Copied LinkedIn URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>
            {SITE_META.name.toUpperCase()} · {SITE_META.role.toUpperCase()}
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
