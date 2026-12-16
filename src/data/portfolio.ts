export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  sublabel: string;
  status: string;
  duration: string;
  command: string;
  logs: string[];
  yamlLines: { key: string; value: string; highlight?: boolean }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  badge: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface OpsStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  signal: string;
}

export interface CaseStudyItem {
  index: string;
  tag: string;
  title: string;
  overview: string;
  problem: string;
  constraints?: string[];
  stepsLabel: string;
  steps: string[];
  fix?: string;
  workflow: string;
  results: string[];
  lessons: string;
  stack: string[];
}

export interface OtherWorkItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  index: string;
  category: string;
  title: string;
  description: string;
  repoUrl: string;
  stack: string[];
  visualType: "pipeline" | "terraform" | "ansible" | "observe";
}

export interface ToolGroup {
  id: string;
  number: string;
  title: string;
  summary: string;
  tools: string[];
}

export const SITE_META = {
  name: "Amal S Pillai",
  handle: "amal@cloud",
  role: "Junior Cloud Engineer",
  location: "Kerala, India",
  email: "amalspillai2002@gmail.com",
  resumeUrl: "/Amal-resume.pdf",
  linkedin: "https://www.linkedin.com/in/amal-s-pillai-36344a230/",
  github: "https://github.com/amalspillai02",
};

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "commit",
    step: "01",
    label: "Commit",
    sublabel: "git push",
    status: "TRIGGERED",
    duration: "0.4s",
    command: "git push origin main",
    logs: [
      "webhook: received push event (main @ 8f3a91c)",
      "branch protection: verified signed commit",
      "dispatching workflow: delivery-pipeline.yml",
    ],
    yamlLines: [
      { key: "on:", value: "[push, pull_request]", highlight: true },
      { key: "branches:", value: "[main, release/*]" },
      { key: "concurrency:", value: "ci-${{ github.ref }}" },
    ],
  },
  {
    id: "build",
    step: "02",
    label: "Build & Test",
    sublabel: "CI / checks",
    status: "PASSED",
    duration: "42s",
    command: "npm ci && npm test -- --ci",
    logs: [
      "runner: ubuntu-latest · cache hit (node_modules)",
      "sonar-scanner: quality gate passed (0 critical)",
      "unit & integration suite: 48/48 specs green",
    ],
    yamlLines: [
      { key: "steps:", value: "checkout → test → sonarqube", highlight: true },
      { key: "quality_gate:", value: "strict (fail_on_error: true)" },
      { key: "artifacts:", value: "dist/ + coverage-summary" },
    ],
  },
  {
    id: "ship",
    step: "03",
    label: "Containerize",
    sublabel: "Docker + ECR",
    status: "PUSHED",
    duration: "28s",
    command: "docker buildx build --push",
    logs: [
      "multi-stage build: node:22-alpine (distroless)",
      "image digest: sha256:9c41...e72a pushed to ECR",
      "terraform plan: 0 destroy, 2 in-place updates",
    ],
    yamlLines: [
      { key: "registry:", value: "aws-ecr / production", highlight: true },
      { key: "strategy:", value: "rollingUpdate (maxSurge: 1)" },
      { key: "sbom:", value: "attested & signed" },
    ],
  },
  {
    id: "operate",
    step: "04",
    label: "Operate",
    sublabel: "Cloud + Signals",
    status: "HEALTHY",
    duration: "99.98%",
    command: "kubectl rollout status deploy/app",
    logs: [
      "eks rollout: 3/3 pods ready · readiness probes ok",
      "prometheus: p95 latency 38ms · error rate 0.00%",
      "cloudflare waf + nginx tls: edge active",
    ],
    yamlLines: [
      { key: "observability:", value: "prometheus + grafana", highlight: true },
      { key: "edge:", value: "nginx + cloudflare-waf" },
      { key: "alerts:", value: "better-stack -> on-call" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "JUL 2025 — PRESENT",
    role: "Junior Cloud Engineer",
    company: "Cygnoz Pvt. Ltd.",
    location: "Kerala, India",
    badge: "Current Role",
    isCurrent: true,
    summary:
      "Building and supporting the delivery and cloud operations behind applications across development, testing, and production environments.",
    highlights: [
      "Maintain Jenkins and GitHub Actions pipelines, webhooks, and environment-specific release workflows.",
      "Deploy and troubleshoot Dockerized workloads on Linux VPS infrastructure; support Nginx, SSL/TLS, DNS, and Cloudflare WAF.",
      "Work across AWS and Azure services, including Azure API Management, Key Vault, and Blob Storage.",
      "Support MongoDB and Redis, production incident response, root-cause analysis, and monitoring with Prometheus and Grafana.",
    ],
    tags: ["CI/CD", "Linux", "AWS + Azure", "Docker", "Observability"],
  },
  {
    period: "NOV 2024 — MAY 2025",
    role: "DevOps Intern",
    company: "Synnefo Solutions",
    location: "Kerala, India",
    badge: "Internship",
    isCurrent: false,
    summary:
      "Built hands-on experience across CI/CD automation, container orchestration, and cloud infrastructure provisioning.",
    highlights: [
      "Built CI/CD pipelines with Jenkins, Git, and Docker for automated build and deployment workflows.",
      "Provisioned and managed cloud infrastructure using AWS, Terraform, Kubernetes, and Ansible.",
      "Configured Linux servers, Nginx reverse proxies, and monitoring stacks with Prometheus and Grafana.",
    ],
    tags: ["Docker", "Kubernetes", "AWS", "Terraform", "Ansible"],
  },
];

export const EDUCATION = [
  {
    title: "B.Tech, Computer Science & Engineering",
    institution: "College of Engineering, Pathanapuram",
    period: "2020 — 2024",
  },
];

export const OPS_LOOP: OpsStep[] = [
  {
    number: "01",
    title: "Detect",
    description: "Notice the signal in logs, metrics, or user reports.",
    detail:
      "Prometheus alerts, Better Stack checks, and structured container logs surface anomalies early.",
    signal: "alert: firing · p95 > threshold",
  },
  {
    number: "02",
    title: "Triage",
    description: "Understand impact and narrow down the failing layer.",
    detail:
      "Correlate ingress, DNS/WAF, container health, and database metrics to isolate the blast radius.",
    signal: "scope: ingress -> pod -> db",
  },
  {
    number: "03",
    title: "Restore",
    description: "Coordinate a safe recovery and verify service health.",
    detail:
      "Roll back faulty releases, restart degraded workers, and validate readiness probes under load.",
    signal: "rollout: verified · 200 OK",
  },
  {
    number: "04",
    title: "Learn",
    description: "Record the root cause and improve the runbook.",
    detail:
      "Turn every incident into a permanent guardrail—better alerts, automated checks, and clear docs.",
    signal: "runbook: updated · guardrails++",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    index: "01",
    tag: "EDGE SECURITY / INFRASTRUCTURE",
    title:
      "WordPress Bot Mitigation: Cloudflare WAF and Origin Tuning Cut Origin CPU from ~100% to ~10%",
    overview:
      "Reduced origin load on WordPress sites receiving automated bot traffic by filtering suspicious requests at the edge and tuning caching and reverse-proxy settings on the origin.",
    problem:
      "WordPress sites were hit by bot traffic and probing requests against sensitive endpoints. These requests drove origin CPU to roughly 100% and caused process pressure that affected legitimate visitors.",
    constraints: [
      "The Cloudflare Free plan allows only 5 custom rules, so each rule had to cover several patterns.",
      "Rules could not block real customers or admin access.",
    ],
    stepsLabel: "Engineering approach",
    steps: [
      "Reviewed Cloudflare security events and origin logs to identify the highest-volume request patterns.",
      "Wrote custom rules combining conditions within the 5-rule limit, targeting login and XML-RPC endpoints, known bad bots, and suspicious country / ASN patterns.",
      "Tuned LiteSpeed caching and Nginx reverse-proxy settings so cacheable requests never reached PHP.",
      "Reviewed events after deployment and refined rules to remove false positives.",
    ],
    workflow:
      "Before: Traffic (including bots) → WordPress origin → ~100% CPU  |  After: Traffic → Cloudflare WAF → Legitimate requests → Cached / tuned origin → ~10% CPU",
    results: [
      "Origin CPU reduced from ~100% to ~10% (~90% reduction)",
      "Combined edge WAF filtering with origin-side LiteSpeed & Nginx caching",
    ],
    lessons:
      "Rule budgets force prioritization: combine conditions, order rules by volume, and review events regularly. The CPU reduction came from the WAF and origin tuning together.",
    stack: [
      "Cloudflare WAF",
      "Custom Rules",
      "LiteSpeed",
      "Nginx",
      "SSL/TLS",
      "DNS",
    ],
  },
  {
    index: "02",
    tag: "PRODUCTION INCIDENT / LINUX NETWORKING",
    title: "Resolving Intermittent Redis Timeouts Caused by Hairpin NAT",
    overview:
      "Diagnosed intermittent ETIMEDOUT errors between application containers and a Redis instance on the same VPS, tracing them to a network path through the server's public IP.",
    problem:
      "Application containers intermittently failed to reach Redis. Redis was healthy and reachable from the host, making the failure difficult to isolate.",
    stepsLabel: "Investigation",
    steps: [
      "Confirmed Redis was running and reachable directly from the host.",
      "Compared connectivity from the host with connectivity from inside application containers.",
      "Found failures occurred only when containers connected through the host's own public IP.",
      "Identified hairpin NAT (NAT loopback) behavior in the hosting network: traffic leaving a container for the host's public address was not reliably routed back.",
    ],
    fix: "Pointed REDIS_HOST at the Docker bridge gateway (172.17.0.1 on this host) so container-to-Redis traffic stayed on the internal host network.",
    workflow:
      "Before: Container → VPS public IP → hairpin NAT → Redis (ETIMEDOUT)  |  After: Container → Docker bridge gateway → Redis on host (internal path)",
    results: [
      "Redis connection errors dropped from ~20/day to 0",
      "Root cause isolated in ~3 hours",
      "Removed unnecessary public-network hop so Redis traffic stays internal",
    ],
    lessons:
      "Isolate layer by layer (application, container, host, network) before changing service settings. The fix was a network-path change, not a Redis tuning change.",
    stack: ["Docker", "Redis", "Linux", "Docker Networking", "VPS Hosting"],
  },
  {
    index: "03",
    tag: "CODE QUALITY / CI/CD",
    title: "Introducing Automated Code Quality Gates Across Five Projects",
    overview:
      "Introduced a consistent static analysis workflow combining developer-side feedback in the IDE with automated pipeline scans, adapted to the team's testing maturity.",
    problem:
      "Code quality checks were manual and inconsistent. Projects had no automated test coverage, so a default quality gate requiring coverage would have blocked builds even when code passed every other check.",
    stepsLabel: "Engineering approach",
    steps: [
      "Piloted the workflow on two projects before planning the five-project rollout.",
      "Configured SonarQube for IDE in Connected Mode in VS Code so developers see issues before committing.",
      "Integrated SonarQube analysis into Jenkins and GitHub Actions pipelines.",
      'Built a custom "No code coverage" quality gate enforcing bugs, vulnerabilities, and code smells without making missing coverage an automatic blocker.',
      "Wrote a report for leadership documenting the decisions and Community Build limitations.",
    ],
    workflow:
      "VS Code (SonarQube for IDE) → Git commit / push → Jenkins or GitHub Actions → SonarQube analysis → Custom Quality Gate",
    results: [
      "~18 issues (bugs and code smells) caught before production in pilot",
      "2 of 5 projects onboarded in the pilot stage",
      "~2 minutes of scan time added per build",
    ],
    lessons:
      "A quality policy has to match the team's actual practice. A coverage requirement with no automated tests would have been ignored or removed; a gate on bugs and vulnerabilities was adopted.",
    stack: [
      "SonarQube Community Build",
      "Jenkins",
      "GitHub Actions",
      "SonarQube for IDE",
      "VS Code",
    ],
  },
  {
    index: "04",
    tag: "DEPLOYMENT AUTOMATION / RELEASE ENGINEERING",
    title: "Standardized Multi-Environment CI/CD and Docker Deployment",
    overview:
      "Standardized how applications are built, configured, and deployed across DEV, SIT, UAT, SBX, and PROD using a Bash deployment script, Jenkins pipelines on Linux agents, and GitLab.",
    problem:
      "Deployments depended on repeated manual steps—choosing .env files, handling branches, building images, replacing containers, and notifying the team. A source-control disruption also required migrating repositories without breaking pipelines.",
    stepsLabel: "Engineering approach",
    steps: [
      "Built update-env.sh to apply environment configuration, run Git operations, build the Docker image, replace the container, and post a Microsoft Teams notification.",
      "Configured Jenkins pipelines on dedicated Linux agents with parameters for source branch selection and environment-specific configuration.",
      "Implemented branch synchronization workflows for UAT and PROD.",
      "Migrated repositories into a GitLab group via Git mirror operations, stored automation tokens in Jenkins credentials, and updated checkout stages.",
    ],
    workflow:
      "Source Branch → Jenkins Pipeline → Env Selection (DEV / SIT / UAT / SBX / PROD) → Git & Config → Docker Build & Replace → Teams Notification",
    results: [
      "Standardized release workflow across DEV, SIT, UAT, SBX, and PROD",
      "Migrated repositories to GitLab and restored Jenkins CI/CD continuity",
      "Automated Docker image builds, container replacement, and Teams alerts",
    ],
    lessons:
      "Scripted deployments only help if the steps are the same everywhere. Standardizing the workflow mattered more than the script itself.",
    stack: [
      "Jenkins",
      "GitLab",
      "Git",
      "Docker",
      "Bash",
      "Linux",
      "Microsoft Teams Webhooks",
    ],
  },
  {
    index: "05",
    tag: "OBSERVABILITY / INFRASTRUCTURE MONITORING",
    title: "Centralized VPS Monitoring and Automated Alert Delivery",
    overview:
      "Built a central Prometheus monitoring setup on a dedicated VPS and routed Alertmanager alerts through an n8n workflow into a Microsoft Teams channel.",
    problem:
      "Servers were checked individually, and there was no common place where the team would see an alert.",
    stepsLabel: "Engineering approach",
    steps: [
      "Deployed Prometheus on a dedicated monitoring VPS.",
      "Configured scrape jobs for Prometheus itself, a development node, and cAdvisor container metrics.",
      "Configured Alertmanager rules and routes.",
      "Built an n8n webhook workflow that formats and forwards alerts to Microsoft Teams.",
      "Connected the monitoring services through the required Docker networks.",
    ],
    workflow:
      "Monitored Hosts / Exporters → Prometheus → Alertmanager → n8n Webhook → Microsoft Teams",
    results: [
      "Centralized Prometheus & cAdvisor metrics collection on a dedicated VPS",
      "Automated Alertmanager alert delivery into Microsoft Teams via n8n",
      "Eliminated manual per-server endpoint checks for monitored targets",
    ],
    lessons:
      "Alert delivery is useful only if the team reads the channel. Routing and alert quality matter more than the number of rules.",
    stack: [
      "Prometheus",
      "Alertmanager",
      "n8n",
      "Docker",
      "cAdvisor",
      "Microsoft Teams",
    ],
  },
];

export const OTHER_WORK: OtherWorkItem[] = [
  {
    title: "Database cost evaluation",
    description:
      "Tested a MongoDB Atlas M10 to M0 migration with mongodump / mongorestore, resolved authentication errors, and reviewed connection strings stored in Azure Key Vault.",
  },
  {
    title: "Azure configuration",
    description:
      "Configured environment-specific Azure API Management tiers (Consumption for non-prod, Basic for prod), Azure Key Vault for secrets and connection strings, and Azure Blob Storage.",
  },
  {
    title: "Self-hosted LMS",
    description:
      "Deployed Moodle on Ubuntu with Nginx, PHP 8.3, MySQL 8.4, and Let's Encrypt, and resolved SSL certificate provisioning issues.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    category: "DELIVERY",
    title: "Node.js CI/CD on AWS EKS",
    description:
      "Automated a delivery path with Jenkins, Git, Docker, and Amazon ECR, then deployed to Kubernetes with rollout strategies and Prometheus + Grafana monitoring.",
    repoUrl: "https://github.com/amalspillai02/project3",
    stack: ["Jenkins", "AWS EKS", "Docker", "Amazon ECR", "Prometheus"],
    visualType: "pipeline",
  },
  {
    index: "02",
    category: "INFRASTRUCTURE",
    title: "Cloud-native microservices",
    description:
      "Explored a Kubernetes-based e-commerce platform with Terraform infrastructure, service discovery, deployment workflows, autoscaling, and monitoring.",
    repoUrl: "https://github.com/amalspillai02/ecom-project",
    stack: ["Terraform", "Kubernetes", "AWS", "Grafana"],
    visualType: "terraform",
  },
  {
    index: "03",
    category: "CONFIGURATION",
    title: "Self-healing Apache with Ansible",
    description:
      "Automated Apache setup with reusable roles, templates, OS-aware tasks, and handlers that respond cleanly to configuration changes.",
    repoUrl: "https://github.com/amalspillai02/project2",
    stack: ["Ansible", "Linux", "YAML", "Configuration"],
    visualType: "ansible",
  },
  {
    index: "04",
    category: "MONITORING",
    title: "Microservices uptime monitoring",
    description:
      "Containerized a small monitoring system with health checks, service networking, and an Nginx reverse proxy for a clear view of service status.",
    repoUrl: "https://github.com/amalspillai02/vite-nginx-devops",
    stack: ["Docker", "Compose", "Nginx", "Monitoring"],
    visualType: "observe",
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: "cloud",
    number: "01",
    title: "Cloud & Compute",
    summary: "Daily cloud infrastructure, Linux administration, and containers.",
    tools: ["AWS", "Azure (APIM & Key Vault)", "Linux", "Docker", "Kubernetes"],
  },
  {
    id: "delivery",
    number: "02",
    title: "Delivery & Quality",
    summary: "Automated CI/CD pipelines, IaC, and pre-merge quality gates.",
    tools: ["Jenkins", "GitHub Actions", "Terraform", "Ansible", "SonarQube"],
  },
  {
    id: "platforms",
    number: "03",
    title: "Edge & Networking",
    summary: "Reverse proxies, TLS/DNS, and WAF protection under real traffic.",
    tools: ["Nginx", "Cloudflare WAF", "SSL/TLS & DNS"],
  },
  {
    id: "observe",
    number: "04",
    title: "Observe & Datastores",
    summary: "Production metrics, incident triage, and core application stores.",
    tools: ["Prometheus", "Grafana", "Redis", "MongoDB"],
  },
];
