import { Layers, ShieldCheck, Workflow } from "lucide-react";

const PILLARS = [
  {
    icon: Workflow,
    cmd: "ci-cd --automate",
    title: "Repeatable Delivery",
    description:
      "CI/CD workflows with Jenkins and GitHub Actions that turn manual deployments into predictable, auditable releases.",
  },
  {
    icon: Layers,
    cmd: "docker --multi-cloud",
    title: "Cloud & Containers",
    description:
      "Dockerized workloads, Linux VPS operations, Nginx reverse proxies, and multi-cloud infrastructure across AWS and Azure.",
  },
  {
    icon: ShieldCheck,
    cmd: "observe --slo",
    title: "Observable Operations",
    description:
      "Prometheus, Grafana, Better Stack, and structured incident triage to catch issues early and keep services resilient.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-[#08080b] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-zinc-400">
              <span className="text-zinc-600">01 //</span>{" "}
              <span className="text-emerald-400/75">$</span> whoami --profile
            </span>
            <h2 className="mt-3 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Where software meets infrastructure.
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <p className="font-mono text-lg leading-relaxed font-medium tracking-tight text-zinc-100 sm:text-xl">
              I make deployments repeatable, services observable, and production
              issues easier to solve.
            </p>
            <div className="grid gap-6 font-mono text-xs leading-relaxed text-zinc-400 sm:grid-cols-2 sm:text-sm">
              <p>
                Today, I build and support delivery workflows and cloud
                operations at Cygnoz. My day-to-day spans CI/CD, Linux,
                containers, cloud services, and the troubleshooting that keeps
                applications available.
              </p>
              <p>
                I started with the building blocks—Docker, AWS, Ansible, and
                Kubernetes—and bring that practical, automation-first mindset to
                production work.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-lg border border-white/10 bg-[#0d0d11] p-6 transition-all hover:border-white/25"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded border border-emerald-500/25 bg-[#070709] text-emerald-400/85">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    <span className="text-emerald-400/65">$</span> {pillar.cmd}
                  </span>
                </div>
                <h3 className="mt-4 font-mono text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
