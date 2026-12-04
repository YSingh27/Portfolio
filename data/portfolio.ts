// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

// Absolute base URL, needed for canonical links and absolute OG image URLs.
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deploy, so this is correct
// automatically. Set NEXT_PUBLIC_SITE_URL once a custom domain is attached.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Shown as chips on the social share card (components/og.tsx). Kept short:
// four is what fits on one line at 1200px.
export const ogHighlights = ["AI Agents", "LLM Evals", "RAG", "Multi-Agent"];

// Search keywords for <meta name="keywords">.
export const keywords = [
  "AI Software Engineer",
  "AI Agents",
  "Multi-Agent Systems",
  "LLM Evaluation",
  "LLM-as-Judge",
  "RAG",
  "Prompt Engineering",
  "RLHF",
  "Python",
  "Yuvraj Singh Chandrawat",
];

export const profile = {
  name: "Yuvraj Singh Chandrawat",
  handle: "yuvraj",
  role: "AI Software Engineer",
  tagline:
    "I build, evaluate, and improve AI agents, multi-agent systems, and LLM-powered applications.",
  location: "Gurugram, India",
  email: "yuvraj.chandrawat00143@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/yuvrajchandrawat-commits",
    linkedin: "https://www.linkedin.com/in/yuvraj-singh-chandrawat-a81389294",
    twitter: "",
  },
  about: [
    "I'm an AI Software Engineer with 2.5+ years of experience building, evaluating, and improving AI agents, multi-agent systems, and applications powered by Large Language Models.",
    "At Ethara AI I lead a team producing evaluation benchmarks and post-training data (RLHF, SFT, golden agent trajectories) for frontier LLMs and autonomous agents — while delivering hands-on across 10–15 concurrent client projects. I also build the GenAI infrastructure behind that work: OpenAI-/Anthropic-compatible inference bridges with tool calling, LLM-as-judge evaluation, reward scoring, and automated QC pipelines.",
    "I've shipped agentic applications using multi-agent orchestration, RAG, function calling, and Vision-Language Models, on a strong foundation of Python, Docker, Git, and AWS.",
  ],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Agentic Image-to-TSX Pipeline",
    description:
      "A UI code copilot: a CrewAI multi-agent system that turns UI design images into production-ready Next.js/React TSX components. Role-specialized agents handle layout parsing, component mapping, and code synthesis, using Gemini and Vision-Language Models, with automated syntactic validation so every design yields a compilable component.",
    tech: ["CrewAI", "Gemini API", "VLMs", "Next.js", "React", "Python"],
    github: "",
    live: "",
    featured: true,
  },
  {
    title: "Kuberha — Voice & Vision Retail Assistant",
    description:
      "A voice- and vision-driven AI agent platform for automated billing, inventory, and product cataloguing. Function-calling agents retrieve product data via RAG over FAISS and Pinecone; Grounding DINO + SAM pipelines with image slicing recognize labels on dense shelves. Sub-2-second voice response latency enables real-time conversational billing at point of sale.",
    tech: ["RAG", "FAISS", "Pinecone", "Grounding DINO", "SAM", "OpenCV"],
    github: "",
    live: "",
    featured: true,
  },
  {
    title: "LLM Inference Bridge",
    description:
      "Built at Ethara AI: an OpenAI-/Anthropic-compatible model inference bridge with tool-calling support, letting containerized autonomous agents in evaluation harnesses run on hosted frontier models as their backend.",
    tech: ["Python", "Tool Calling", "Docker", "AWS"],
  },
  {
    title: "Agent Evaluation & Reward Scoring",
    description:
      "Built at Ethara AI: evaluation infrastructure for multi-agent LLM systems combining LLM-as-judge rubric scoring with programmatic pytest validation, plus automated QC pipelines checking task structure, grading logic, and data leakage across batches of 100+ tasks.",
    tech: ["LLM-as-Judge", "pytest", "Python", "Docker"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Software Engineer",
    company: "Ethara AI",
    period: "Dec 2024 — Present · Gurugram",
    points: [
      "Lead a team building evaluation benchmarks and post-training data for frontier LLMs and autonomous AI agents, while owning the full lifecycle of 10–15 parallel client projects.",
      "Built an OpenAI-/Anthropic-compatible inference bridge with tool calling, so containerized agents in evaluation harnesses can run on hosted frontier models.",
      "Orchestrate large-scale agent runs in sandboxed Docker environments on AWS EC2/ECR, analysing agent reasoning, tool use, and failure modes across multiple frontier LLMs.",
      "Built LLM-as-judge prompts and automated QC pipelines that validate task structure, grading logic, data leakage, and trajectory quality across batches of 100+ tasks.",
      "Built reward-scoring infrastructure combining rubric scoring with pytest validation, and synthetic input generators that surface agent failure modes before release.",
      "Turn client requirements into team standards and review checklists, and communicate agent behaviour and evaluation results to non-technical stakeholders.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Ethara AI",
    period: "Feb 2024 — Dec 2024 · Gurugram",
    points: [
      "Designed agentic benchmark and evaluation tasks: sandboxed containerized environments, instructions, hidden tests and graders, reference solutions, and metadata.",
      "Generated agent trajectories with multiple frontier LLMs and produced golden trajectories to client specifications.",
      "Provided RLHF preference feedback and wrote SFT data by correcting faulty model outputs.",
      "Shipped through a Git workflow with feature branches, PR review, and CI-gated checks, packaging apps as Docker images.",
    ],
  },
  {
    role: "B.Tech, Computer Science & Engineering",
    company: "Medicaps University",
    period: "Sept 2020 — June 2024 · Indore",
    points: ["CGPA 7.1 / 10"],
  },
];

export const skills: Record<string, string[]> = {
  "Generative & Agentic AI": [
    "LLMs",
    "AI Agents",
    "Tool / Function Calling",
    "CrewAI",
    "LangGraph",
    "RAG",
    "Prompt Engineering",
    "Structured Outputs",
    "Anthropic / OpenAI / Gemini APIs",
    "FAISS",
    "Pinecone",
    "VLMs",
  ],
  "LLM Evaluation & Post-Training": [
    "Benchmark Design",
    "Golden Trajectories",
    "LLM-as-Judge",
    "Reward Scoring",
    "RLHF",
    "SFT Data",
    "Contamination Checks",
  ],
  "ML & Computer Vision": [
    "PyTorch",
    "TensorFlow",
    "Keras",
    "Scikit-Learn",
    "Transformers",
    "NLP",
    "OpenCV",
    "Grounding DINO",
    "SAM",
  ],
  Programming: ["Python", "SQL", "JavaScript", "Java"],
  "Data & Testing": ["NumPy", "Pandas", "PySpark", "ETL", "pytest", "Automated QC"],
  "Cloud & DevOps": [
    "AWS (EC2, ECR, Lambda, SageMaker, Bedrock)",
    "Docker",
    "Git & GitHub",
    "Bash",
  ],
};
