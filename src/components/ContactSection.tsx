"use client";

import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  FileText,
  Send,
} from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { SITE_META } from "@/data/portfolio";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === "string") {
        body.append(key, value);
      }
    });

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (res.ok) {
        setFormStatus("sent");
        form.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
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
              <span>READY FOR CONNECTION</span>
            </span>
          </div>

          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12">
            {/* Left Info & Links */}
            <div className="lg:col-span-6">
              <h2 className="font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl sm:leading-[1.15]">
                Let&apos;s build a{" "}
                <span className="text-[var(--accent)]">steadier</span> way
                forward.
              </h2>

              <p className="mt-4 font-mono text-sm leading-relaxed text-[var(--text-muted)]">
                Open to conversations about Junior Cloud / DevOps roles,
                platform engineering, and making software delivery dependable.
              </p>

              {/* Email-only direct strip */}
              <div className="mt-7 flex items-center justify-between gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-3">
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
                  onClick={copyEmail}
                  className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_META.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  <FileText className="h-4 w-4" />
                  <span>Résumé PDF</span>
                </a>

                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>

                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>

            {/* Right Netlify Contact Form */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="space-y-4 rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 lg:col-span-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent)]">$</span> send-message
                --to amal
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] text-[var(--text-muted)]"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] text-[var(--text-muted)]"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] text-[var(--text-muted)]"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Role, project, or question..."
                  className="mt-1.5 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:border-emerald-500/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="inline-flex items-center gap-2 rounded bg-emerald-400/90 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-950 transition-all hover:bg-emerald-400 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {formStatus === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                </button>

                {formStatus === "sent" && (
                  <span className="font-mono text-xs text-[var(--accent-text)]">
                    Message sent — thanks!
                  </span>
                )}
                {formStatus === "error" && (
                  <span className="font-mono text-xs text-rose-400">
                    Could not submit here; please email directly.
                  </span>
                )}
              </div>
            </form>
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
