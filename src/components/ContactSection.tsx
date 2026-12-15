"use client";

import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { SITE_META } from "@/data/portfolio";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null,
  );

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[var(--bg-elevated)] pt-20 pb-14 md:pt-24"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)]">
          {/* Terminal titlebar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-chrome)] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/15" />
              <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                05 // <span className="text-[var(--accent)]">$</span> git push
                contact
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              READY FOR CONNECTION
            </span>
          </div>

          <div className="p-8 sm:p-12 md:p-14">
            <h2 className="max-w-2xl font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.12]">
              Let&apos;s build a{" "}
              <span className="text-[var(--accent)]">steadier</span> way
              forward.
            </h2>

            <p className="mt-5 max-w-xl font-mono text-sm leading-relaxed text-[var(--text-muted)]">
              Open to conversations about Cloud / DevOps opportunities, platform
              engineering, and making software delivery more dependable.
            </p>

            {/* Direct Contact Strip */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="group flex min-w-0 items-center gap-3"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[var(--text-faint)]">
                      EMAIL
                    </div>
                    <div className="truncate font-mono text-xs text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {SITE_META.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(SITE_META.email, "email")}
                  className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3">
                <a
                  href={SITE_META.phoneHref}
                  className="group flex min-w-0 items-center gap-3"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[var(--text-faint)]">
                      PHONE
                    </div>
                    <div className="truncate font-mono text-xs text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {SITE_META.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("+918590426995", "phone")}
                  className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-5 py-3 font-mono text-xs font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <span>Send an Email</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_META.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-emerald-500/40 bg-[var(--accent-soft)] px-5 py-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-inset)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>

              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-inset)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 font-mono text-xs text-[var(--text-faint)] sm:flex-row sm:items-center">
          <div>
            {SITE_META.name.toUpperCase()} · {SITE_META.role.toUpperCase()}
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
