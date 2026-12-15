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
  problem: string;
  stepsLabel: string;
  steps: string[];
  fix?: string;
  results: string[];
  whyItMatters?: string;
  stack: string[];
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
    tag: "CODE QUALITY & CI/CD",
    title: "SonarQube rollout across five projects",
    problem:
      "Code quality checks were manual and inconsistent. The team had no automated testing, so standard quality gates that require coverage would have blocked every build.",
    stepsLabel: "What I did",
    steps: [
      "Piloted on two projects, then planned a five-phase rollout across all projects.",
      "Made SonarQube for IDE (Connected Mode) mandatory in VS Code so issues are caught before commit.",
      "Integrated scans into Jenkins and GitHub Actions pipelines.",
      'Built a custom "No code coverage" Quality Gate enforcing bugs, vulnerabilities, and code smells without penalizing missing tests.',
      "Wrote a formal report to leadership documenting these decisions and Community Build limitations.",
    ],
    results: [
      "~18 bugs & smells caught pre-prod in pilot",
      "40% onboarded in pilot (5-phase rollout)",
      "~2 min scan time added per build",
    ],
    whyItMatters:
      "Adapted the quality gate to the team's real workflow instead of copying a default policy.",
    stack: ["SonarQube Community Build", "Jenkins", "GitHub Actions", "VS Code"],
  },
  {
    index: "02",
    tag: "INCIDENT TRIAGE & NETWORKING",
    title: "Intermittent Redis ETIMEDOUT on a VPS",
    problem:
      "Application containers intermittently failed to connect to Redis on the same host with ETIMEDOUT errors, while Redis itself remained healthy.",
    stepsLabel: "Triage",
    steps: [
      "Confirmed Redis was up and reachable directly from the host.",
      "Confirmed failures only occurred when containers connected via the server's public address.",
      "Identified hairpin NAT on the hosting provider's network: traffic leaving a container to the host's own public IP was not routed back.",
    ],
    fix: "Pointed REDIS_HOST at the Docker bridge gateway (172.17.0.1) so containers reach Redis over the internal network without leaving the host.",
    results: [
      "Errors dropped from ~20/day to 0",
      "~3 hours to root cause",
      "Internal-only traffic (faster & safer)",
    ],
    stack: ["Docker", "Redis", "Linux Networking", "Hostinger VPS"],
  },
  {
    index: "03",
    tag: "EDGE SECURITY & ORIGIN PROTECTION",
    title: "Cloudflare WAF under Free-plan limits",
    problem:
      "Client sites faced bot traffic and probing, causing CPU spikes and process floods on the origin. The Cloudflare Free plan allows only 5 custom rules.",
    stepsLabel: "What I did",
    steps: [
      "Designed rules to cover the highest-risk patterns within the 5-rule limit by combining conditions (login/xmlrpc endpoints, known bad bots, country/ASN patterns).",
      "Paired the WAF with origin-side tuning (LiteSpeed cache, Nginx reverse proxy settings) to protect the origin if a request slips through.",
      "Reviewed security events regularly and tuned rules to avoid blocking legitimate customers.",
    ],
    results: [
      "~35% drop in origin CPU spikes",
      "~1,500+ blocked requests/day",
      "0 false positives after tuning",
    ],
    stack: ["Cloudflare WAF", "Nginx", "LiteSpeed", "SSL/TLS", "DNS"],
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
