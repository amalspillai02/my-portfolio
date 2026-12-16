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
  problem?: string;
  stepsLabel: string;
  steps: string[];
  workflow?: string;
  resultsLabel: string;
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
    tag: "CODE QUALITY / CI/CD",
    title: "Introducing Automated Code Quality Gates Across Five Projects",
    overview:
      "Introduced a consistent static code analysis workflow combining developer-side feedback via SonarQube for IDE with automated pipeline scans, adapted to the team's testing maturity.",
    problem:
      "Code quality checks were largely manual and inconsistent. Projects did not yet have automated test coverage, so a default quality gate requiring coverage would have blocked builds even when code passed other checks.",
    stepsLabel: "Engineering approach",
    steps: [
      "Piloted the workflow on two projects before planning a wider five-project rollout.",
      "Configured SonarQube for IDE in Connected Mode in VS Code so developers catch issues before commit.",
      "Integrated SonarQube analysis into Jenkins and GitHub Actions pipelines.",
      "Created a custom quality gate enforcing bugs, vulnerabilities, and code smells without making missing test coverage an automatic blocker.",
      "Documented the rollout approach and Community Build limitations for stakeholders.",
    ],
    workflow:
      "VS Code (SonarQube for IDE) → Git commit / push → Jenkins / GitHub Actions → SonarQube analysis → Custom Quality Gate",
    resultsLabel: "Measured outcomes",
    results: [
      "~18 bugs and code smells identified before production during pilot",
      "2 of 5 projects (40%) in initial pilot / onboarding stage",
      "~2 minutes of scan time added per build",
    ],
    whyItMatters:
      "Introduced repeatable code analysis without applying a quality policy that did not match the team's testing maturity.",
    stack: [
      "SonarQube Community Build",
      "Jenkins",
      "GitHub Actions",
      "SonarQube for IDE",
      "VS Code",
    ],
  },
  {
    index: "02",
    tag: "PRODUCTION INCIDENT / LINUX NETWORKING",
    title: "Resolving Intermittent Redis Timeouts Caused by Hairpin NAT",
    overview:
      "Investigated intermittent Redis connection timeouts from application containers running on the same VPS as Redis, tracing the issue to the public IP network path rather than a Redis failure.",
    problem:
      "Application containers intermittently received ETIMEDOUT errors when connecting to Redis via the VPS public address, while Redis itself remained running and reachable directly from the host.",
    stepsLabel: "Investigation and fix",
    steps: [
      "Verified that the Redis service was running and reachable directly from the host.",
      "Compared connectivity from the host against application containers.",
      "Identified that failures only occurred when containers connected to the host's own public IP.",
      "Traced the behavior to hairpin NAT / NAT loopback handling in the hosting network.",
      "Updated the application Redis host configuration to use the Docker bridge gateway (172.17.0.1) over the internal host path.",
    ],
    workflow:
      "Before: Container → VPS Public IP → Hairpin NAT → Redis (ETIMEDOUT)  |  After: Container → Docker Bridge (172.17.0.1) → Redis (Internal)",
    resultsLabel: "Measured outcomes",
    results: [
      "Redis connection errors reduced from ~20/day to 0 after the change",
      "Root cause isolated in ~3 hours",
      "Removed unnecessary public-network route for container-to-host Redis traffic",
    ],
    whyItMatters:
      "Evidence-based isolation across application, container, host, and network layers fixed the root cause without unnecessary Redis tuning.",
    stack: ["Docker", "Redis", "Linux", "Docker Networking", "Hostinger VPS"],
  },
  {
    index: "03",
    tag: "EDGE SECURITY / WAF / INFRASTRUCTURE",
    title: "WordPress Bot Mitigation: Reducing Origin CPU Utilization from 100% to 10%",
    overview:
      "Implemented Cloudflare WAF rules and origin-side configuration improvements for WordPress sites experiencing automated bot traffic, blocking suspicious requests at the edge.",
    problem:
      "WordPress sites received bot traffic and probing requests causing high origin CPU utilization and process pressure. The Cloudflare plan had a limited custom-rule budget requiring efficient combined conditions.",
    stepsLabel: "Engineering approach",
    steps: [
      "Reviewed traffic and security events to identify high-risk request patterns.",
      "Designed custom WAF rules combining conditions within the available rule limit.",
      "Targeted sensitive WordPress endpoints (login, XML-RPC), known bad bots, and country/ASN patterns where appropriate.",
      "Applied supporting origin-side improvements with LiteSpeed caching and Nginx reverse-proxy settings.",
      "Reviewed security events and tuned rules to avoid disrupting legitimate visitors.",
    ],
    workflow:
      "Internet Traffic → Cloudflare WAF Custom Rules → Legitimate Requests → Nginx / LiteSpeed Origin",
    resultsLabel: "Reported outcomes",
    results: [
      "Origin CPU utilization reduced from ~100% to ~10% (~90% reduction)",
      "~1,500+ blocked requests/day during review period",
      "No observed false positives after tuning",
    ],
    whyItMatters:
      "Moved unwanted request filtering to the edge under strict plan limits, combining WAF design with origin-side performance tuning.",
    stack: [
      "Cloudflare WAF",
      "Cloudflare Custom Rules",
      "Nginx",
      "LiteSpeed",
      "SSL/TLS",
      "DNS",
    ],
  },
  {
    index: "04",
    tag: "DEPLOYMENT AUTOMATION / INFRASTRUCTURE",
    title: "Automated Multi-Environment Docker Deployment with Teams Notifications",
    overview:
      "Designed and implemented a Bash-based deployment automation script (update-env.sh) to standardize application deployments, container replacement, and Teams notifications across projects.",
    problem:
      "Deployments required repeated manual steps—selecting .env configs, running Git operations, building Docker images, replacing containers, and notifying the team—increasing effort and risk of configuration mistakes.",
    stepsLabel: "Engineering approach",
    steps: [
      "Automated selection and application of environment-specific .env configurations.",
      "Integrated repository and branch Git operations required by the deployment workflow.",
      "Automated Docker image builds using each service's Dockerfile.",
      "Scripted stopping/removing existing containers and starting replacement containers from the new image.",
      "Added Microsoft Teams webhook notifications to report deployment activity.",
    ],
    workflow:
      "Init → Env Selection → Git Operations → Docker Build → Container Replace → Microsoft Teams Notification",
    resultsLabel: "Outcomes",
    results: [
      "Standardized recurring Docker deployment operations across projects",
      "Automated image building and container replacement end-to-end",
      "Improved team visibility via automated Teams deployment notifications",
    ],
    stack: [
      "Bash",
      "Linux",
      "Git",
      "Docker",
      "Dockerfile",
      "Microsoft Teams Webhooks",
    ],
  },
  {
    index: "05",
    tag: "OBSERVABILITY / INFRASTRUCTURE MONITORING",
    title: "Centralized VPS Monitoring and Automated Alert Delivery",
    overview:
      "Implemented a centralized Prometheus monitoring setup and connected Alertmanager to an n8n workflow to forward infrastructure alerts to Microsoft Teams.",
    problem:
      "Monitoring infrastructure across separate VPS instances required manual checks and lacked unified alert delivery to the team's communication channel.",
    stepsLabel: "Engineering approach",
    steps: [
      "Deployed Prometheus on a dedicated monitoring VPS.",
      "Configured scrape jobs for Prometheus and monitored targets, including a development node and cAdvisor container metrics.",
      "Configured Alertmanager to process Prometheus alert rules.",
      "Connected Alertmanager to an n8n webhook receiver and built a workflow forwarding alerts to Microsoft Teams.",
      "Connected monitoring services through Docker network configuration.",
    ],
    workflow:
      "Monitored Hosts / Exporters → Prometheus → Alertmanager → n8n Webhook → Microsoft Teams",
    resultsLabel: "Outcomes",
    results: [
      "Centralized metrics collection for configured VPS and container targets",
      "Automated delivery of infrastructure alerts to Microsoft Teams",
      "Reduced reliance on manually checking individual monitoring endpoints",
    ],
    stack: ["Prometheus", "Alertmanager", "n8n", "Docker", "Microsoft Teams"],
  },
  {
    index: "06",
    tag: "DATABASE OPERATIONS / CLOUD COST",
    title: "MongoDB Atlas Cluster Migration and Cost Evaluation",
    overview:
      "Executed a migration exercise from a MongoDB Atlas M10 cluster to an M0 free-tier cluster to evaluate lower-cost hosting, covering dump/restore, auth troubleshooting, and config review.",
    problem:
      "The database ran on a paid Atlas tier, and the team needed to evaluate a lower-cost option against data size, tier constraints, and application compatibility.",
    stepsLabel: "Engineering approach",
    steps: [
      "Provisioned a destination M0 cluster and evaluated source storage against tier limits.",
      "Exported data with mongodump and restored into the target cluster with mongorestore.",
      "Troubleshot MongoDB authentication and verified connectivity using mongosh.",
      "Reviewed application connection strings stored in Azure Key Vault, including retry writes and write concern options.",
    ],
    workflow:
      "Source Atlas Cluster → mongodump → Backup Files → mongorestore → Destination Cluster → Connectivity Checks",
    resultsLabel: "Outcomes",
    results: [
      "Validated a structured Atlas cluster-tier dump-and-restore workflow",
      "Evaluated lower-cost database hosting against application requirements",
      "Identified connection-string settings requiring environment review",
    ],
    stack: [
      "MongoDB Atlas",
      "mongodump",
      "mongorestore",
      "mongosh",
      "Azure Key Vault",
    ],
  },
  {
    index: "07",
    tag: "CI/CD / SOURCE-CONTROL MANAGEMENT",
    title: "Source-Control Migration and Jenkins Pipeline Integration",
    overview:
      "Migrated project repositories to GitLab and updated Jenkins integration to restore and maintain repository-based build and deployment workflows.",
    problem:
      "A source-control platform disruption affected repository access and existing automation, requiring migration to an alternative platform without losing development workflows.",
    stepsLabel: "Engineering approach",
    steps: [
      "Migrated repositories into a GitLab group using Git mirror operations to transfer history and references.",
      "Created GitLab access credentials and configured tokens in Jenkins credentials.",
      "Updated Jenkins checkout stages and branch synchronization workflows to target GitLab.",
      "Configured Jenkins Linux agents for pipeline execution.",
    ],
    workflow:
      "Previous SCM → Git Mirror Migration → GitLab Group → Jenkins Credentials & Checkout → Build / Deploy Pipeline",
    resultsLabel: "Outcomes",
    results: [
      "Established GitLab as the repository host for migrated projects",
      "Restored Jenkins CI/CD access using managed GitLab credentials",
      "Created a repeatable workflow for repository migration and pipeline updates",
    ],
    stack: ["GitHub", "GitLab", "Jenkins", "Git", "Linux"],
  },
  {
    index: "08",
    tag: "CI/CD / RELEASE ENGINEERING",
    title: "Multi-Environment CI/CD and Release Workflow Standardization",
    overview:
      "Standardized release workflows across DEV, SIT, UAT, SBX, and PROD environments using Jenkins, GitLab, and environment-specific deployment configurations.",
    problem:
      "Applications and microservices deployed across five environments each required specific source branches, configs, and targets, demanding consistent repeatable release pipelines.",
    stepsLabel: "Engineering approach",
    steps: [
      "Integrated GitLab repositories with Jenkins using stored credentials and dedicated Linux Jenkins agents.",
      "Automated repository checkout, parameterized branch selection, and UAT/PROD branch synchronization.",
      "Developed scripts for environment-specific configuration updates.",
      "Connected deployment workflows to Docker-based application delivery.",
    ],
    workflow:
      "Source Branch → Jenkins Pipeline → Environment Selection (DEV / SIT / UAT / SBX / PROD) → Config → Docker Target",
    resultsLabel: "Outcomes",
    results: [
      "Improved consistency across DEV, SIT, UAT, SBX, and PROD release workflows",
      "Reduced repetitive repository and configuration operations",
      "Clearer separation between development, testing, and production releases",
    ],
    stack: ["Jenkins", "GitLab", "Docker", "Linux", "Bash", "Node.js"],
  },
  {
    index: "09",
    tag: "CLOUD INFRASTRUCTURE / SECURITY",
    title: "Azure API Management and Secure Configuration Management",
    overview:
      "Supported Azure infrastructure across production and non-production environments, spanning API Management tiers, Key Vault secret management, Blob Storage, and MongoDB Atlas.",
    stepsLabel: "Engineering approach",
    steps: [
      "Supported Azure API Management across environments (Consumption tier for non-prod, Basic tier for production).",
      "Centralized application secrets and database connection strings in Azure Key Vault.",
      "Maintained environment-specific application configuration and Azure Blob Storage integrations.",
      "Supported application integrations with MongoDB Atlas.",
    ],
    workflow:
      "Application Services → Azure API Management → Backend Services  (+ Key Vault Secrets & Blob Storage)",
    resultsLabel: "Outcomes",
    results: [
      "Supported environment-specific API Management infrastructure",
      "Centralized sensitive application configuration in Azure Key Vault",
      "Maintained clear separation between production and non-production tiers",
    ],
    stack: [
      "Azure API Management",
      "Azure Key Vault",
      "Azure Blob Storage",
      "MongoDB Atlas",
    ],
  },
  {
    index: "10",
    tag: "LINUX ADMINISTRATION / HOSTING",
    title: "Self-Hosted Moodle LMS Infrastructure",
    overview:
      "Deployed a self-hosted Moodle Learning Management System on an Ubuntu VPS, configuring the application runtime, MySQL database, Nginx reverse proxy, domain, and Let's Encrypt HTTPS.",
    stepsLabel: "Engineering approach",
    steps: [
      "Prepared an Ubuntu VPS and installed Moodle 5.1.1.",
      "Set up MySQL 8.4 and configured PHP 8.3 with required extensions.",
      "Configured Nginx to serve the LMS application and domain routing.",
      "Worked on HTTPS certificate provisioning and investigated Let's Encrypt SSL issues.",
    ],
    workflow: "Browser → DNS → Nginx / HTTPS → Moodle (PHP 8.3) → MySQL 8.4",
    resultsLabel: "Outcomes",
    results: [
      "Established the full application, database, and web-server stack on Ubuntu VPS",
      "Troubleshot PHP dependency and Let's Encrypt SSL provisioning issues",
    ],
    stack: ["Ubuntu", "Moodle 5.1.1", "MySQL 8.4", "PHP 8.3", "Nginx", "Let's Encrypt"],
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
