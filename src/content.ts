// Every word on the site lives here. Components only render it.
// Rule: only claims that are true and checkable. No status labels like "pending merge".

export const profile = {
  name: "Jasmeet Singh",
  short: "Jasmeet",
  title: "Software Engineer",
  tagline: "Backend · Cloud · AI",
  bio: "I build backend, cloud and AI systems, then deploy and run them in production myself. I contribute to CNCF open source and teach what I learn on LinkedIn, Hashnode and YouTube.",
  now: "Pursuing an M.Tech in CSE at IIT Patna and open to 6-month remote SDE internships.",
  location: "Bangalore, India",
  email: "jasmeetsingh17100@gmail.com",
  photo: "/photos/me.png",
  badges: ["IIT Patna", "Ex-HFCL", "CNCF LFX", "Drasi", "GDG J&K"],
  stack: ["Python", "Go", "Rust", "C++", "SQL", "FastAPI", "PostgreSQL", "MongoDB", "AWS", "Kubernetes", "Docker", "Terraform", "Prometheus", "Grafana", "Next.js"],
  // Set to "/resume.pdf" after dropping a PDF in public/ (strip the phone number first).
  resume: "",
};

export const socials = [
  { id: "github", label: "GitHub", url: "https://github.com/kaffie-1517" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jasmeetsingh1517/" },
  { id: "x", label: "X", url: "https://x.com/kaffie1517" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@KaffKube" },
  { id: "blog", label: "Hashnode", url: "https://jasmeetsingh1517.hashnode.dev/" },
] as const;

export const impact = [
  { value: "250+", label: "microservices deployed via Helm on EKS" },
  { value: "5,000+", label: "users on the systems I ran at HFCL" },
  { value: "87.5%", label: "less CPU on a 500 MB edge robot" },
  { value: "100+", label: "Reframe installs on the Chrome Web Store" },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  headline: string;
  summary: string;
  details: string[];
  metric?: string;
  stack: string[];
  links: { label: string; url: string }[];
  colors: [string, string];
  glyph: string;
  logo?: string; // the project's own icon, when it has one
};

export const projects: Project[] = [
  {
    // Kept deliberately short: name, one line and the usage number only. No stack, architecture or live link.
    id: "medscribe",
    name: "MedScribe",
    category: "AI · healthcare · co-founder",
    headline: "An AI clinical scribe, in real use.",
    summary: "I co-founded MedScribe, an AI clinical scribe for doctors. Used by 2 doctors so far.",
    details: [],
    metric: "Used by 2 doctors so far",
    stack: [],
    links: [],
    colors: ["#0b3d91", "#1b86ee"],
    glyph: "✚",
    logo: "/logos/medscribe.svg",
  },
  {
    id: "reframe",
    name: "Reframe",
    category: "Chrome extension",
    headline: "LinkedIn messaging, finally usable.",
    summary: "Turns LinkedIn's cramped chat box into a full-screen, two-column messenger. Live on the Chrome Web Store.",
    details: [
      "Two columns: conversations on the left, the thread on the right. No feed, no ads.",
      "Zero data collection and zero network requests: it only injects a bundled stylesheet.",
      "Re-applies itself across LinkedIn's in-page navigation, so it survives a single-page app it doesn't control.",
    ],
    metric: "100+ installs · 10+ countries · 4.7★",
    stack: ["Manifest V3", "JavaScript", "CSS", "Chrome APIs"],
    links: [
      { label: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/reframe-linkedin-messagin/mmapbabiapjdkdfafnppbbebnadpjcep" },
      { label: "Launch post", url: "https://lnkd.in/p/dnGVxwEW" },
    ],
    colors: ["#2563eb", "#7dd3fc"],
    glyph: "R",
    logo: "/logos/reframe.png",
  },
  {
    id: "edge",
    name: "Edge Observability Stack",
    category: "Observability",
    headline: "A full monitoring stack in under 300 MB.",
    summary: "App, database and dashboards on a robot module with 2 CPU cores and 500 MB of RAM. Built as a solution for Origin (formerly 10x Construction).",
    details: [
      "Swapped Prometheus for VictoriaMetrics: 87.5% less CPU.",
      "The whole stack stays under 300 MB of memory, run with Docker Compose.",
      "CI/CD included, so the device gets the same build every time.",
    ],
    metric: "−87.5% CPU",
    stack: ["VictoriaMetrics", "Grafana", "Docker Compose", "CI/CD"],
    links: [{ label: "GitHub", url: "https://github.com/kaffie-1517/Resource-Constrained-Edge-Observability-Stack--CI-CD-" }],
    colors: ["#ea580c", "#facc15"],
    glyph: "◎",
  },
  {
    id: "provenn",
    name: "ProveNN Reimburse",
    category: "Backend · multi-tenant",
    headline: "Tamper-proof invoices for every tenant.",
    summary: "A multi-tenant reimbursement platform that stamps, hashes and verifies expense documents.",
    details: [
      "Tenant comes from the signed JWT, never from the request. Another tenant's claim returns 404, not 403.",
      "Postgres job queue with FOR UPDATE SKIP LOCKED, retries with exponential backoff and stale-job recovery.",
      "SHA-256 of every stamped PDF, plus a reference code and QR on each page.",
      "37 tests against a real Postgres, Prometheus metrics and a Grafana dashboard.",
    ],
    metric: "37 tests · real Postgres",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "Prometheus"],
    links: [{ label: "GitHub", url: "https://github.com/kaffie-1517/provenn-reimburse" }],
    colors: ["#7c3aed", "#c084fc"],
    glyph: "✓",
  },
  {
    id: "disputeforge",
    name: "DisputeForge",
    category: "AI · payments",
    headline: "The best chargeback is the one that never happens.",
    summary: "A risk engine that runs before the dispute. Built for the Razorpay AI Buildathon 2026.",
    details: [
      "Flags transactions likely to turn into chargebacks.",
      "Heads off disputes with proactive, personalised outreach.",
      "Pre-assembles evidence packages that meet card-network rules.",
    ],
    stack: ["AI agents", "Risk scoring", "Payments"],
    links: [{ label: "GitHub", url: "https://github.com/kaffie-1517/buildathon" }],
    colors: ["#dc2626", "#fb7185"],
    glyph: "⚑",
  },
  {
    id: "relay",
    name: "Relay",
    category: "AI · accessibility",
    headline: "A voice for people with aphasia.",
    summary: "Listens to a syllable, a tapped word or a fragment and, mid-sentence, offers 3–4 complete sentences the person might mean.",
    details: [
      "Tap a sentence and it's spoken in the person's own voice.",
      "If the sentence asks for something (a reminder, a booking), Relay does it.",
      "Real-time prediction under tight latency and accessibility constraints.",
    ],
    stack: ["LLMs", "Speech", "Real-time UX"],
    links: [
      { label: "GitHub", url: "https://github.com/kaffie-1517/voice" },
      { label: "Demo", url: "https://www.youtube.com/@KaffKube" },
    ],
    colors: ["#059669", "#6ee7b7"],
    glyph: "“",
  },
  {
    id: "iac",
    name: "Terraform + Ansible",
    category: "Infrastructure as code",
    headline: "Terraform provisions, Ansible configures.",
    summary: "Four EC2 servers (1 master, 3 clients) across dev and prod Terraform workspaces, configured with Ansible.",
    details: ["Separate dev and prod workspaces from one codebase.", "Ansible playbooks configure the fleet after provisioning."],
    stack: ["Terraform", "Ansible", "AWS EC2"],
    links: [
      { label: "Terraform", url: "https://github.com/kaffie-1517/terraform-js" },
      { label: "Ansible", url: "https://github.com/kaffie-1517/ansible-js" },
    ],
    colors: ["#4338ca", "#60a5fa"],
    glyph: "⌘",
  },
];

export const openSource = [
  {
    id: "volcano-global",
    name: "Volcano-global",
    org: "CNCF · LFX Mentorship, Term 1 2026",
    summary: "Multi-cluster batch scheduling on Kubernetes. I wrote a Go (Ginkgo) end-to-end test suite that runs on Kind + Karmada.",
    stack: ["Go", "Ginkgo", "Kubernetes", "Karmada"],
    url: "https://github.com/volcano-sh/volcano-global",
    logo: "/logos/volcano.png",
    colors: ["#b91c1c", "#f97316"] as [string, string],
  },
  {
    id: "drasi",
    name: "Drasi",
    org: "CNCF Sandbox · Rust",
    summary: "Change detection and reactive data processing, created at Microsoft Azure Incubations. Merged PRs in CI and docs.",
    stack: ["Rust", "GitHub Actions", "Docs"],
    url: "https://github.com/drasi-project",
    logo: "/logos/drasi.png",
    colors: ["#0f766e", "#2dd4bf"] as [string, string],
  },
];

export type Role = {
  org: string;
  label: string; // short name on the timeline bar
  title: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  dates: string;
  color: string;
  logo: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: "Drasi (CNCF Sandbox)",
    label: "Drasi",
    title: "Open Source Contributor",
    start: "2026-01",
    end: null,
    dates: "Jan 2026 – Present",
    color: "#14b8a6",
    logo: "/logos/drasi.png",
    points: ["Merged PRs in CI and docs for a Rust-based CNCF project."],
  },
  {
    org: "Cloud Native Computing Foundation (CNCF)",
    label: "CNCF · LFX",
    title: "LFX Mentee, Volcano-global (Term 1)",
    start: "2026-03",
    end: "2026-05",
    dates: "Term 1 2026",
    color: "#3b82f6",
    logo: "/logos/cncf.png",
    points: ["Go (Ginkgo) end-to-end tests for Kubernetes multi-cluster scheduling on Kind + Karmada."],
  },
  {
    org: "HFCL",
    label: "HFCL · SDE (Infra)",
    title: "SDE (Infra)",
    start: "2024-06",
    end: "2026-02",
    dates: "Jun 2024 – Feb 2026",
    color: "#22c55e",
    logo: "/logos/hfcl.jpg",
    points: [
      "Helm deploys to Kubernetes (EKS) across 250+ microservices serving 5,000+ users.",
      "Serverless layer (Lambda, SQS, S3, Step Functions, DynamoDB) as code with SAM/CloudFormation; bi-weekly releases via GitHub Actions.",
      "Grafana dashboards and Prometheus alerts; warm-standby DR across 2 sites.",
    ],
  },
  {
    org: "HFCL",
    label: "HFCL · GET",
    title: "Graduate Engineer Trainee",
    start: "2024-01",
    end: "2024-06",
    dates: "Jan 2024 – Jun 2024",
    color: "#84cc16",
    logo: "/logos/hfcl.jpg",
    points: ["Linux incident troubleshooting; cron-driven Bash scripts for disk and log rotation."],
  },
  {
    org: "GDG Jammu & Kashmir",
    label: "GDG Jammu & Kashmir",
    title: "Core team",
    start: "2022-01",
    end: null,
    dates: "2022 – Present",
    color: "#a855f7",
    logo: "/logos/gdg.png",
    points: ["Led the region's first DevFest."],
  },
];

export const education = [
  { school: "IIT Patna", degree: "M.Tech, Computer Science & Engineering", dates: "Expected June 2028", logo: "/logos/iitp.png" },
  { school: "NIT Srinagar", degree: "B.Tech, Electronics & Communication", dates: "2020 – 2024", logo: "/logos/nitsri.png" },
];

export const community = [
  "Core team, GDG Jammu & Kashmir since 2022; led the first DevFest",
  "Judge and mentor, Polaris Demo Day 2026",
  "Open-source mentor for ~30 students across 2 cohorts",
  "Amazon ML Challenge 2026: team top 200 of 4,000+",
];

export type Note = {
  id: string;
  folder: "Blog" | "Posts";
  title: string;
  date: string; // YYYY-MM-DD
  where: string;
  body: string[];
  url: string;
};

export const notes: Note[] = [
  {
    id: "reframe-launch",
    folder: "Posts",
    title: "LinkedIn messaging on web sucked, so I fixed it",
    date: "2026-09-18",
    where: "LinkedIn",
    body: ["The launch post for Reframe: why LinkedIn's web messaging felt cramped, and the extension I built to fix it."],
    url: "https://lnkd.in/p/dnGVxwEW",
  },
  {
    id: "polaris",
    folder: "Posts",
    title: "Judge and mentor at Polaris Demo Day 2026",
    date: "2026-05-17",
    where: "LinkedIn",
    body: ["Judging and mentoring student builders at Polaris Demo Day 2026."],
    url: "https://lnkd.in/p/dppuNA8f",
  },
  {
    id: "lfx",
    folder: "Posts",
    title: "LFX Mentorship: CNCF Volcano",
    date: "2026-03-11",
    where: "LinkedIn",
    body: ["Selected as an LFX mentee for Term 1 2026 on Volcano-global, a CNCF project for multi-cluster batch scheduling."],
    url: "https://lnkd.in/p/dj7guEBE",
  },
  {
    id: "virt-vs-containers",
    folder: "Blog",
    title: "Virtualization vs Containerization",
    date: "2025-06-08",
    where: "Hashnode",
    body: ["What a VM virtualizes versus what a container shares with its host, and when you'd pick each."],
    url: "https://jasmeetsingh1517.hashnode.dev/virtualization-vs-containerization",
  },
  {
    id: "minimal-terminals",
    folder: "Blog",
    title: "Minimal Terminals in Docker: why your Ubuntu isn't really Ubuntu (yet)",
    date: "2025-06-04",
    where: "Hashnode",
    body: ["Why the ubuntu image feels empty when you shell into it, and what minimal container images leave out."],
    url: "https://jasmeetsingh1517.hashnode.dev/minimal-terminals-in-docker-why-your-ubuntu-isnt-really-ubuntu-yet",
  },
];

export type AppId = "about" | "projects" | "blog" | "experience" | "terminal" | "mail";

export const apps: { id: AppId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "experience", label: "Experience" },
  { id: "terminal", label: "Terminal" },
  { id: "mail", label: "Contact" },
];
