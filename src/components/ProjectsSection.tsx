import { ArrowUpRight, GitBranch, ShieldAlert, CheckCircle2, Lightbulb } from "lucide-react";
import { CASE_STUDIES, PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectVisual({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "pipeline") {
    return (
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
        <div className="bg-terminal-grid animate-grid-drift absolute inset-0 opacity-80" />
        <div className="relative flex w-full max-w-sm items-center justify-between gap-1.5">
          <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-px -translate-y-1/2 bg-emerald-500/25" />
          <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-1.5 -translate-y-1/2 overflow-hidden">
            <span className="animate-packet absolute top-0 h-1.5 w-10 rounded-full bg-[var(--accent)] blur-[1px]" />
          </div>
          {["GIT", "JENKINS", "DOCKER", "EKS"].map((node, idx) => (
            <div
              key={node}
              style={{ animationDelay: `${idx * 0.4}s` }}
              className="animate-float-node relative z-10 rounded border border-emerald-500/35 bg-[var(--bg-card)] px-2.5 py-2 font-mono text-[11px] font-medium text-[var(--accent-text)]"
            >
              {node}
            </div>
          ))}
        </div>
        <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-[var(--text-faint)]">
          BUILD → TEST → DEPLOY → OBSERVE
        </span>
      </div>
    );
  }

  if (type === "terraform") {
    return (
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
        <div className="relative flex items-center gap-3">
          {[
            { name: "VPC", sub: "network" },
            { name: "EKS", sub: "compute", active: true },
            { name: "APP", sub: "workloads" },
          ].map((block, i) => (
            <div key={block.name} className="flex items-center gap-3">
              <div
                style={{ animationDelay: `${i * 0.5}s` }}
                className={`animate-float-node rounded border px-4 py-3 text-center font-mono ${
                  block.active
                    ? "border-emerald-500/45 bg-[var(--accent-soft)] text-[var(--accent-text)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                }`}
              >
                <div className="text-xs font-semibold">{block.name}</div>
                <div className="mt-1 text-[10px] text-[var(--text-faint)]">
                  {block.sub}
                </div>
              </div>
              {i < 2 && (
                <div className="h-px w-5 bg-[var(--border-strong)]" />
              )}
            </div>
          ))}
        </div>
        <span className="animate-orbit-slow absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] font-mono text-[10px] text-[var(--text-muted)]">
          IaC
        </span>
      </div>
    );
  }

  if (type === "ansible") {
    return (
      <div className="relative flex h-40 items-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-6 py-4">
        <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-emerald-500/[0.08] to-transparent" />
        <div className="relative font-mono text-xs leading-relaxed text-[var(--text-muted)]">
          <div>
            <span className="text-[var(--text-primary)]">- name:</span>{" "}
            configure web
          </div>
          <div className="pl-2 text-[var(--text-faint)]">
            hosts: webservers
          </div>
          <div className="pl-2 text-[var(--text-faint)]">roles: [apache]</div>
          <div className="pl-2 text-[var(--text-primary)]">
            handlers: restart{" "}
            <span className="text-[10px] text-[var(--accent)]">[CHANGED]</span>
          </div>
        </div>
        <div className="absolute right-4 bottom-3 text-right font-mono text-[10px] leading-tight text-[var(--text-faint)]">
          <div>IDEMPOTENT</div>
          <div className="text-[var(--text-secondary)]">BY DESIGN</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
      <svg
        viewBox="0 0 240 60"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 opacity-30"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 30 L55 30 L68 10 L80 50 L92 22 L102 30 L145 30 L158 12 L170 46 L182 24 L192 30 L240 30"
          stroke="var(--ekg-stroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ekg"
        />
      </svg>

      <div className="relative flex items-center justify-center">
        <span className="animate-pulse-ring absolute h-24 w-24 rounded-full border border-emerald-500/35" />
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-emerald-500/40 bg-[var(--bg-card)]/90 text-center">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="mt-1.5 font-mono text-[9px] leading-tight text-[var(--text-primary)]">
            SERVICE
            <br />
            HEALTH
          </span>
        </div>
      </div>
      <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-[var(--text-faint)]">
        METRICS IN · SIGNAL OUT
      </span>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Production Case Studies */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              <span className="text-[var(--text-faint)]">03 //</span>{" "}
              <span className="text-[var(--accent)]">$</span> cat
              ./case-studies.log
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Production case studies.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            Real infrastructure problems solved in production—anonymized to
            protect client details.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.index}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <span className="font-mono text-xs text-[var(--accent)]">
                  CASE {cs.index} · {cs.tag}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cs.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-5 font-mono text-xl font-semibold text-[var(--text-primary)]">
                {cs.title}
              </h3>

              <div className="mt-5 grid gap-6 lg:grid-cols-12">
                {/* Problem + Steps */}
                <div className="space-y-4 lg:col-span-7">
                  <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                      <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>PROBLEM</span>
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                      {cs.problem}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                      {cs.stepsLabel}
                    </div>
                    <ul className="mt-2.5 space-y-2">
                      {cs.steps.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 font-mono text-xs leading-relaxed text-[var(--text-muted)]"
                        >
                          <span className="mt-0.5 text-[var(--accent)]">
                            &gt;
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cs.fix && (
                    <div className="rounded border border-emerald-500/25 bg-[var(--accent-soft)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                      <span className="font-semibold text-[var(--accent-text)]">
                        FIX:{" "}
                      </span>
                      {cs.fix}
                    </div>
                  )}
                </div>

                {/* Results + Why it matters */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>RESULT (APPROX.)</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      {cs.results.map((metric) => (
                        <div
                          key={metric}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                        >
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>

                  {cs.whyItMatters && (
                    <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                        <Lightbulb className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>WHY IT MATTERS</span>
                      </div>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                        {cs.whyItMatters}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Lab & Open-Source Repositories */}
        <div className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent)]">$</span> ls ./lab-repos
              </span>
              <h3 className="mt-2 font-mono text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                Lab &amp; open-source repositories
              </h3>
            </div>
            <p className="font-mono text-xs text-[var(--text-faint)]">
              Hands-on IaC, CI/CD, and monitoring builds on GitHub.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <a
                key={project.title}
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[var(--text-muted)]">
                      {project.index} / {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-faint)] transition-colors group-hover:text-[var(--text-primary)]">
                      <GitBranch className="h-3 w-3" />
                      <span>open repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <ProjectVisual type={project.visualType} />

                  <h4 className="mt-5 font-mono text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
