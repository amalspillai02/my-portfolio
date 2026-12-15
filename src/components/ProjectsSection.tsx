import { ArrowUpRight, GitBranch } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectVisual({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "pipeline") {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded border border-white/10 bg-[#060608] p-4">
        <div className="bg-terminal-grid animate-grid-drift absolute inset-0 opacity-80" />
        <div className="relative flex w-full max-w-sm items-center justify-between gap-1.5">
          <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-px -translate-y-1/2 bg-emerald-400/25" />
          <div className="pointer-events-none absolute top-1/2 right-4 left-4 h-1.5 -translate-y-1/2 overflow-hidden">
            <span className="animate-packet absolute top-0 h-1.5 w-10 rounded-full bg-emerald-400/75 blur-[1px]" />
          </div>
          {["GIT", "JENKINS", "DOCKER", "EKS"].map((node, idx) => (
            <div
              key={node}
              style={{ animationDelay: `${idx * 0.4}s` }}
              className="animate-float-node relative z-10 rounded border border-emerald-400/30 bg-[#0d0d11] px-2.5 py-2 font-mono text-[11px] font-medium text-emerald-200"
            >
              {node}
            </div>
          ))}
        </div>
        <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-zinc-500">
          BUILD → TEST → DEPLOY → OBSERVE
        </span>
      </div>
    );
  }

  if (type === "terraform") {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded border border-white/10 bg-[#060608] p-4">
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
                    ? "border-emerald-400/45 bg-emerald-400/10 text-emerald-200"
                    : "border-white/12 bg-[#0d0d11] text-zinc-300"
                }`}
              >
                <div className="text-xs font-semibold">{block.name}</div>
                <div className="mt-1 text-[10px] text-zinc-500">
                  {block.sub}
                </div>
              </div>
              {i < 2 && <div className="h-px w-5 bg-white/25" />}
            </div>
          ))}
        </div>
        <span className="animate-orbit-slow absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-white/25 font-mono text-[10px] text-zinc-300">
          IaC
        </span>
      </div>
    );
  }

  if (type === "ansible") {
    return (
      <div className="relative flex h-44 items-center overflow-hidden rounded border border-white/10 bg-[#060608] px-6 py-4">
        <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/[0.07] to-transparent" />
        <div className="relative font-mono text-xs leading-relaxed text-zinc-400">
          <div>
            <span className="text-zinc-200">- name:</span> configure web
          </div>
          <div className="pl-2 text-zinc-500">hosts: webservers</div>
          <div className="pl-2 text-zinc-500">roles: [apache]</div>
          <div className="pl-2 text-zinc-200">
            handlers: restart{" "}
            <span className="text-[10px] text-emerald-400/75">[CHANGED]</span>
          </div>
        </div>
        <div className="absolute right-4 bottom-3 text-right font-mono text-[10px] leading-tight text-zinc-500">
          <div>IDEMPOTENT</div>
          <div className="text-zinc-300">BY DESIGN</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden rounded border border-white/10 bg-[#060608]">
      {/* Animated EKG / Heartbeat SVG */}
      <svg
        viewBox="0 0 240 60"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 opacity-25"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 30 L55 30 L68 10 L80 50 L92 22 L102 30 L145 30 L158 12 L170 46 L182 24 L192 30 L240 30"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ekg"
        />
      </svg>

      <div className="relative flex items-center justify-center">
        <span className="animate-pulse-ring absolute h-24 w-24 rounded-full border border-emerald-400/30" />
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-emerald-400/35 bg-[#0b0b0f]/90 text-center">
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="mt-1.5 font-mono text-[9px] leading-tight text-zinc-200">
            SERVICE
            <br />
            HEALTH
          </span>
        </div>
      </div>
      <span className="absolute bottom-2.5 left-3.5 font-mono text-[10px] tracking-wider text-zinc-500">
        METRICS IN · SIGNAL OUT
      </span>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="border-b border-white/10 bg-[#08080b] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-zinc-400">
              <span className="text-zinc-600">03 //</span>{" "}
              <span className="text-emerald-400/75">$</span> ls ./projects
            </span>
            <h2 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Systems built to do the heavy lifting.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-zinc-400">
            Hands-on projects that shaped how I think about automation, safe
            delivery, and resilient services.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <a
              key={project.title}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#0d0d11] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 sm:p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-zinc-400">
                    {project.index} / {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-500 transition-colors group-hover:text-zinc-100">
                    <GitBranch className="h-3 w-3" />
                    <span>open repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <ProjectVisual type={project.visualType} />

                <h3 className="mt-5 font-mono text-lg font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 bg-[#070709] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-zinc-500">
          * Selected personal and learning repositories. Production
          responsibilities are detailed in the experience section above.
        </p>
      </div>
    </section>
  );
}
