export const profile = {
  name: "Ravjot Singh",
  title: "Software Engineer",
  tagline: "Building AI-powered systems, observability tools & developer experiences.",
  location: "Sahibzada Ajit Singh Nagar, Punjab, India",
  email: "ravu2004@gmail.com",
  workEmail: "ravjot.singh@capillarytech.com",
  phone: "+91-8727954660",
  links: {
    github: "https://github.com/ravjot07",
    linkedin: "https://www.linkedin.com/in/ravjot-singh-2a661924b/",
    leetcode: "https://leetcode.com/u/ravjotnotworking/",
    codeforces: "https://codeforces.com/profile/ravjot07",
    portfolio: "#",
    resume: "/Ravjot_Singh_IIITM.pdf",
  },
};

export const stats = [
  { label: "Based in", value: "Bengaluru", color: "brutal-yellow" },
  { label: "Currently", value: "Capillary", color: "brutal-pink" },
  { label: "Studying at", value: "IIITM", color: "brutal-blue" },
  { label: "Class of", value: "2026", color: "brutal-green" },
];

export const experience = [
  {
    company: "Capillary Technologies",
    role: "Software Engineer Intern",
    period: "Oct 2025 — Present",
    location: "Bengaluru, India",
    logo: {
      src: "/logos/capillary.png",
      alt: "Capillary Technologies",
      fallback: "CT",
    },
    logoBg: "brutal-paper",
    color: "brutal-yellow",
    highlights: [
      "Optimized AI-powered conversational bots, improving feature accuracy and overall user experience.",
      "Implemented LLM-powered AI copilot services using embeddings, vector retrieval, SQL queries, and structured JSON outputs.",
      "Designed automated QA frameworks with async processing, batch validation, and failure alerts.",
      "Delivered 10K+ lines of production Python across FastAPI microservices, AI copilots, and Docker deployments.",
    ],
    tags: ["Python", "FastAPI", "LLMs", "Embeddings", "Docker"],
  },
  {
    company: "Linux Foundation — Kmesh (CNCF)",
    role: "LFX Mentee, Software Engineer Intern",
    period: "Mar 2025 — Jun 2025",
    location: "Remote",
    logo: {
      src: "/logos/linuxfoundation.png",
      alt: "Linux Foundation",
      fallback: "LF",
    },
    logoBg: "brutal-paper",
    color: "brutal-mint",
    highlights: [
      "Engineered and deployed an end-to-end e2e test suite using Istio service mesh and Kubernetes clusters across multiple Kmesh modules.",
      "Boosted system reliability by 30% and reduced regressions by 25%.",
      "Collaborated with module owners to add e2e coverage for key commands and features.",
    ],
    tags: ["Go", "Istio", "Kubernetes", "eBPF", "CNCF"],
  },
  {
    company: "Finexos",
    role: "Software Engineer Intern",
    period: "Nov 2024 — Mar 2025",
    location: "Remote",
    logo: {
      src: "/logos/finexos.png",
      alt: "Finexos",
      fallback: "Fx",
    },
    logoBg: "brutal-paper",
    color: "brutal-cream",
    highlights: [
      "Developed Dockerized enterprise web apps, boosting traffic by 25% and mobile engagement by 30%.",
      "Built and integrated RESTful APIs and backend services, enabling data exchange with internal and third-party tools.",
    ],
    tags: ["Node.js", "REST APIs", "Docker", "Backend"],
  },
];

export const openSource = [
  {
    org: "Sugar Labs",
    project: "Sugar",
    color: "brutal-pink",
    badge: "7 features · 15+ bugs",
    highlights: [
      "Developed 7 features and fixed 15+ critical bugs, improving system performance, stability, and code maintainability.",
      "Contributed to a learning platform used by educators and students worldwide.",
    ],
  },
  {
    org: "Confidential Computing Consortium",
    project: "Veraison",
    color: "brutal-blue",
    badge: "4 merged PRs",
    highlights: [
      "Modified command functionality to support unsigned CoRIMs, improving system compatibility.",
      "Developed a CI pipeline to execute unit tests on every commit.",
      "Authored documentation for CoMID templates, streamlining developer onboarding.",
      "Implemented MAC/IP address validation in Measurement.Valid, enhancing reliability and security.",
    ],
  },
];

export const skills = {
  Languages: ["Python", "C++", "Go", "JavaScript", "TypeScript", "SQL", "Bash"],
  Backend: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Microservices", "System Design"],
  "AI / ML": ["LLMs", "RAG", "Embeddings", "Vector DBs", "Prompt Engineering", "AI Agents"],
  "Cloud & DevOps": ["Docker", "Kubernetes", "Helm", "CI/CD", "GitHub Actions", "Istio", "Grafana"],
  Databases: ["MongoDB", "Redis", "PostgreSQL", "MySQL"],
  Tools: ["Git", "Linux", "bpftrace", "eBPF", "Observability"],
};

export const projects = [
  {
    title: "TraceGuard AI",
    color: "brutal-purple",
    accent: "brutal-yellow",
    description:
      "AI-driven Linux security CLI using LLMs and RAG to generate eBPF probes for syscall and threat monitoring.",
    bullets: [
      "Built a portable syscall telemetry framework using bpftrace and raw syscalls for kernel-level observability.",
      "Implemented automated threat detection with syscall parsing and heuristic rules to catch privilege escalation.",
      "Used Milvus + Sentence-Transformers + Anthropic API for RAG-powered probe generation.",
    ],
    stack: ["Python", "eBPF", "bpftrace", "Milvus", "Anthropic API", "Linux"],
  },
];

export const achievements = [
  {
    logo: {
      kind: "img",
      src: "https://icons.duckduckgo.com/ip3/portkey.ai.ico",
      alt: "Portkey",
      bg: "brutal-paper",
    },
    title: "1st Place — Portkey AI Builder Hackathon",
    color: "brutal-yellow",
  },
  {
    logo: {
      kind: "img",
      src: "https://icons.duckduckgo.com/ip3/iiitm.ac.in.ico",
      alt: "IIITM",
      bg: "brutal-paper",
    },
    title: "1st Place — Akrati UI/UX Design Competition",
    color: "brutal-pink",
  },
  {
    logo: {
      kind: "img",
      src: "https://cdn.simpleicons.org/linuxfoundation",
      alt: "Linux Foundation",
      bg: "brutal-paper",
    },
    title: "Core Contributor & Community Champion — The Linux Foundation",
    color: "brutal-blue",
  },
  {
    logo: {
      kind: "text",
      text: "AURORA",
      bg: "brutal-purple",
      textColor: "brutal-paper",
    },
    title: "Core Team & Design Lead — Aurora 2024 (7,000+ attendees)",
    color: "brutal-green",
  },
  {
    logo: {
      kind: "img",
      src: "https://cdn.simpleicons.org/leetcode",
      alt: "LeetCode",
      bg: "brutal-paper",
    },
    title: "LeetCode Knight (1905) · Codeforces Specialist (1479)",
    color: "brutal-orange",
  },
  {
    logo: {
      kind: "img",
      src: "https://cdn.simpleicons.org/cncf",
      alt: "CNCF",
      bg: "brutal-paper",
    },
    title: "Open Source — CNCF, Veraison, Sugar Labs",
    color: "brutal-purple",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
