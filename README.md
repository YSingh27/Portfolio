<div align="center">

<img src="docs/banner.svg" alt="Yuvraj Singh Chandrawat — AI Software Engineer" width="100%" />

<br />
<br />

[![Next.js](https://img.shields.io/badge/Next.js_16-0d1117?style=for-the-badge&logo=nextdotjs&logoColor=3ef2a4)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-0d1117?style=for-the-badge&logo=react&logoColor=3ef2a4)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-0d1117?style=for-the-badge&logo=typescript&logoColor=3ef2a4)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-0d1117?style=for-the-badge&logo=vercel&logoColor=3ef2a4)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0d1117?style=for-the-badge&labelColor=0d1117&color=3ef2a4)](LICENSE)

**My personal portfolio: a dark, terminal-inspired site for my work on AI agents, LLM evaluation, and agentic applications.**

[**Live Demo**](#) &nbsp;·&nbsp;
[**Resume**](public/resume.pdf) &nbsp;·&nbsp;
[**LinkedIn**](https://www.linkedin.com/in/yuvraj-singh-chandrawat-a81389294) &nbsp;·&nbsp;
[**Report a Bug**](https://github.com/yuvrajchandrawat-commits/Portolio/issues)

</div>

<!-- Add a screenshot: save it as docs/screenshot.png, then uncomment the line below -->
<!-- <p align="center"><img src="docs/screenshot.png" alt="Portfolio preview" width="100%" /></p> -->

<br />

## <img src="https://api.iconify.design/lucide/user-round.svg?color=%233ef2a4" width="22" height="22" /> About

```ts
const me = {
  name: "Yuvraj Singh Chandrawat",
  role: "AI Software Engineer",
  location: "Gurugram, India",
  experience: "2.5+ years",
  focus: ["AI agents", "LLM evals", "RAG", "multi-agent systems"],
};
```

This is the source code for my personal portfolio. It's a single-page site built with **Next.js (App Router)** and **TypeScript**, styled like a terminal. It shows my experience building and evaluating AI agents, my projects, and how to reach me.

All of the content lives in one data file, so I can update the site without editing any components.

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%233ef2a4" width="22" height="22" /> Features

| | Feature | Details |
|:-:|---|---|
| <img src="https://api.iconify.design/lucide/zap.svg?color=%233ef2a4" width="18" /> | **Static and fast** | The page is pre-rendered at build time, so it loads quickly |
| <img src="https://api.iconify.design/lucide/terminal.svg?color=%233ef2a4" width="18" /> | **Terminal aesthetic** | Grid background, glowing green accents, monospace type |
| <img src="https://api.iconify.design/lucide/keyboard.svg?color=%233ef2a4" width="18" /> | **Typewriter hero** | The role text types itself out with a blinking cursor |
| <img src="https://api.iconify.design/lucide/layout-grid.svg?color=%233ef2a4" width="18" /> | **Project cards** | Tech-stack tags, links to code and live demos, hover animations |
| <img src="https://api.iconify.design/lucide/git-commit-vertical.svg?color=%233ef2a4" width="18" /> | **Experience timeline** | Roles and education on a vertical timeline |
| <img src="https://api.iconify.design/lucide/smartphone.svg?color=%233ef2a4" width="18" /> | **Responsive** | On mobile, the menu collapses behind a menu button |
| <img src="https://api.iconify.design/lucide/accessibility.svg?color=%233ef2a4" width="18" /> | **Accessible** | Semantic HTML; respects `prefers-reduced-motion` |
| <img src="https://api.iconify.design/lucide/database.svg?color=%233ef2a4" width="18" /> | **Data-driven** | All content comes from `data/portfolio.ts` |

## <img src="https://api.iconify.design/lucide/layers.svg?color=%233ef2a4" width="22" height="22" /> Tech Stack

<p>
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,css,vercel&theme=dark" alt="Next.js, React, TypeScript, CSS, Vercel" />
</p>

| Category   | Technology                                     |
| ---------- | ---------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router) |
| UI         | [React 19](https://react.dev/)                 |
| Language   | [TypeScript](https://www.typescriptlang.org/)  |
| Styling    | Plain CSS with custom properties               |
| Fonts      | Inter & JetBrains Mono via `next/font`         |
| Hosting    | [Vercel](https://vercel.com/)                  |

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%233ef2a4" width="22" height="22" /> Project Structure

```
.
├── app/
│   ├── globals.css        # Global styles & theme variables
│   ├── layout.tsx         # Root layout, fonts, SEO metadata
│   └── page.tsx           # Main page (all sections)
├── components/
│   ├── Nav.tsx            # Sticky navbar with mobile menu
│   └── Typewriter.tsx     # Typing animation for the hero
├── data/
│   └── portfolio.ts       # All site content lives here
├── docs/
│   └── banner.svg         # README banner
├── public/
│   └── resume.pdf         # Downloadable resume
├── package.json
└── tsconfig.json
```

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%233ef2a4" width="22" height="22" /> Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **v20.9 or later**
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yuvrajchandrawat-commits/Portolio.git
cd Portolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally   |

## <img src="https://api.iconify.design/lucide/palette.svg?color=%233ef2a4" width="22" height="22" /> Customization

All content is in **`data/portfolio.ts`**:

| Export       | What it controls                                    |
| ------------ | --------------------------------------------------- |
| `profile`    | Name, role, tagline, location, email, socials, bio  |
| `projects`   | Project cards: title, description, tech, links      |
| `experience` | Timeline entries: role, company, period, highlights |
| `skills`     | Skill groups and their items                        |

**Update the resume:** replace `public/resume.pdf` with a new file of the same name.

**Change the theme:** edit the CSS variables at the top of `app/globals.css`:

```css
:root {
  --bg: #07090d;
  --accent: #3ef2a4; /* change this to restyle the whole site */
}
```

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%233ef2a4" width="22" height="22" /> Deployment

The easiest way to deploy is with **[Vercel](https://vercel.com/new)**:

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Click **Deploy**. No configuration is needed.

Every later push to `main` redeploys the site automatically.

## <img src="https://api.iconify.design/lucide/mail.svg?color=%233ef2a4" width="22" height="22" /> Contact

<p>
  <a href="mailto:yuvraj.chandrawat00143@gmail.com"><img src="https://img.shields.io/badge/Email-0d1117?style=for-the-badge&logo=gmail&logoColor=3ef2a4" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/yuvraj-singh-chandrawat-a81389294"><img src="https://img.shields.io/badge/LinkedIn-0d1117?style=for-the-badge&logo=linkedin&logoColor=3ef2a4" alt="LinkedIn" /></a>
  <a href="https://github.com/yuvrajchandrawat-commits"><img src="https://img.shields.io/badge/GitHub-0d1117?style=for-the-badge&logo=github&logoColor=3ef2a4" alt="GitHub" /></a>
</p>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%233ef2a4" width="22" height="22" /> License

This project is open source under the [MIT License](LICENSE). You're welcome to use it as inspiration for your own portfolio, but please don't present my personal content as your own.

<br />

<div align="center">
  <sub><code>// built with Next.js by Yuvraj Singh Chandrawat</code></sub>
  <br />
  <sub>If you like this project, consider giving it a star.</sub>
</div>
