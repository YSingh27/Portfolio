// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
//  Anything marked TODO is placeholder text to replace.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Yuvraj Singh Chandrawat",
  handle: "yuvraj",
  role: "Software Developer",
  tagline: "I build fast, reliable things for the web.", // TODO
  location: "India", // TODO: city, country
  email: "you@example.com", // TODO
  resumeUrl: "", // TODO: e.g. "/resume.pdf" (put the file in /public)
  socials: {
    github: "https://github.com/yuvrajchandrawat-commits",
    linkedin: "", // TODO
    twitter: "", // TODO (leave empty to hide)
  },
  about: [
    // TODO: 2–3 short paragraphs about you
    "I'm a developer who enjoys turning ideas into clean, working software. I care about good UX, readable code, and shipping things people actually use.",
    "Right now I'm focused on full-stack web development with TypeScript, React and Node. Outside of code you'll find me learning something new, reading, or tinkering with side projects.",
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
  // TODO: replace with your real projects
  {
    title: "Project One",
    description:
      "A short description of what this project does, the problem it solves, and what you're proud of in it.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    github: "https://github.com/yuvrajchandrawat-commits",
    live: "",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "Another project. Mention a concrete outcome if you can — users, performance gains, or what you learned.",
    tech: ["React", "Node.js", "Express"],
    github: "https://github.com/yuvrajchandrawat-commits",
    featured: true,
  },
  {
    title: "Project Three",
    description: "A smaller project, tool, or experiment worth showing off.",
    tech: ["Python", "FastAPI"],
    github: "https://github.com/yuvrajchandrawat-commits",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  // TODO: jobs, internships, freelance work, or education
  {
    role: "Software Developer Intern",
    company: "Company Name",
    period: "2025 — Present",
    points: [
      "Built and shipped features used by X users.",
      "Improved something measurable by Y%.",
    ],
  },
  {
    role: "B.Tech, Computer Science",
    company: "Your University",
    period: "2022 — 2026",
    points: ["Relevant coursework, clubs, or achievements."],
  },
];

export const skills: Record<string, string[]> = {
  // TODO: adjust to your stack
  Languages: ["TypeScript", "JavaScript", "Python", "SQL"],
  Frontend: ["React", "Next.js", "HTML/CSS", "Tailwind"],
  Backend: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  Tools: ["Git", "Docker", "Linux", "Vercel"],
};
