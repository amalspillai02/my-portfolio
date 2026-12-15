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
  role: "Cloud / DevOps Engineer",
  location: "Kerala, India",
  email: "amalspillai2002@gmail.com",
  phone: "+91 85904 26995",
  phoneHref: "tel:+918590426995",
  whatsapp: "https://wa.me/918590426995",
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
    role: "Cloud / DevOps Engineer",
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
    detail: "Prometheus alerts, Better Stack checks, and structured container logs surface anomalies early.",
    signal: "alert: firing · p95 > threshold",
  },
  {
    number: "02",
    title: "Triage",
    description: "Understand impact and narrow down the failing layer.",
    detail: "Correlate ingress, DNS/WAF, container health, and database metrics to isolate the blast radius.",
    signal: "scope: ingress -> pod -> db",
  },
  {
    number: "03",
    title: "Restore",
    description: "Coordinate a safe recovery and verify service health.",
    detail: "Roll back faulty releases, restart degraded workers, and validate readiness probes under load.",
    signal: "rollout: verified · 200 OK",
  },
  {
    number: "04",
    title: "Learn",
    description: "Record the root cause and improve the runbook.",
    detail: "Turn every incident into a permanent guardrail—better alerts, automated checks, and clear docs.",
    signal: "runbook: updated · guardrails++",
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
    title: "Cloud",
    summary: "Multi-cloud compute, networking, identity, and managed storage.",
    tools: [
      "AWS",
      "Azure",
      "EC2",
      "EKS",
      "S3",
      "VPC",
      "IAM",
      "RDS",
      "CloudWatch",
      "Azure APIM",
      "Azure Key Vault",
      "Azure Blob Storage",
    ],
  },
  {
    id: "delivery",
    number: "02",
    title: "Delivery & IaC",
    summary: "Repeatable pipelines, infrastructure as code, and quality gates.",
    tools: [
      "Jenkins",
      "GitHub Actions",
      "GitLab",
      "Git",
      "Webhooks",
      "Terraform",
      "Ansible",
      "SonarQube",
    ],
  },
  {
    id: "platforms",
    number: "03",
    title: "Platforms & Edge",
    summary: "Container orchestration, Linux administration, and edge security.",
    tools: [
      "Linux",
      "Docker",
      "Kubernetes",
      "Nginx",
      "Bash",
      "Cloudflare WAF",
      "SSL/TLS & DNS",
      "Render",
    ],
  },
  {
    id: "observe",
    number: "04",
    title: "Observe & Operate",
    summary: "Metrics, dashboards, datastores, and production reliability.",
    tools: [
      "Prometheus",
      "Grafana",
      "Better Stack",
      "MongoDB",
      "Redis",
      "SQL",
      "Incident Response",
      "Root-Cause Analysis",
    ],
  },
  {
    id: "workflows",
    number: "05",
    title: "Workflows & APIs",
    summary: "Automation glue and external service integrations.",
    tools: ["n8n", "Graph API", "WhatsApp Cloud API", "REST APIs"],
  },
];
