<div align="center">

# Yuvraj Singh Chandrawat — Portfolio

**My personal developer portfolio: a fast, dark-themed website for my projects, experience and skills.**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[**Live Demo**](#) · [**Report a Bug**](https://github.com/yuvrajchandrawat-commits/Portolio/issues) · [**GitHub Profile**](https://github.com/yuvrajchandrawat-commits)

</div>

<!-- Add a screenshot: save it as docs/screenshot.png, then uncomment the line below -->
<!-- ![Portfolio preview](docs/screenshot.png) -->

---

## 📑 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Contact](#-contact)
- [License](#-license)

---

## 🧑‍💻 About

This is the source code for my personal portfolio. It's a single-page site built with **Next.js (App Router)** and **TypeScript**, styled like a terminal. It shows who I am, what I've built and how to reach me.

All of the content lives in one data file, so I can update the site without editing any components.

## ✨ Features

- ⚡ **Static and fast**: the page is pre-rendered at build time, so it loads quickly.
- 🌑 **Dark, terminal-inspired design**: grid background, glowing accents, monospace type.
- ⌨️ **Typewriter hero**: the role text types itself out with a blinking cursor.
- 🗂️ **Project cards**: tech-stack tags, links to code and live demos, and hover animations.
- 🕒 **Experience timeline**: jobs, internships and education.
- 🧰 **Grouped skills**: languages, frontend, backend and tools.
- 📱 **Responsive**: on mobile, the menu collapses behind a menu button.
- ♿ **Accessible**: uses semantic HTML and respects the `prefers-reduced-motion` setting.
- 📝 **Data-driven**: all content comes from `data/portfolio.ts`.

## 🛠 Tech Stack

| Category   | Technology                                   |
| ---------- | -------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router) |
| UI         | [React 19](https://react.dev/)               |
| Language   | [TypeScript](https://www.typescriptlang.org/) |
| Styling    | Plain CSS with custom properties             |
| Fonts      | Inter & JetBrains Mono via `next/font`       |
| Hosting    | [Vercel](https://vercel.com/)                |

## 📁 Project Structure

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
│   └── portfolio.ts       # ✏️ All site content lives here
├── public/                # Static assets (resume, images)
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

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

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the dev server with hot reload     |
| `npm run build` | Create an optimized production build     |
| `npm run start` | Serve the production build locally       |

## 🎨 Customization

All content is in **`data/portfolio.ts`**:

| Export       | What it controls                                         |
| ------------ | -------------------------------------------------------- |
| `profile`    | Name, role, tagline, location, email, socials, bio       |
| `projects`   | Project cards: title, description, tech, links           |
| `experience` | Timeline entries: role, company, period, highlights      |
| `skills`     | Skill groups and their items                             |

**Add a resume:** put `resume.pdf` in `public/` and set `resumeUrl: "/resume.pdf"`. A "resume" button then appears in the navbar.

**Change the theme:** edit the CSS variables at the top of `app/globals.css`:

```css
:root {
  --bg: #07090d;
  --accent: #3ef2a4;   /* change this to restyle the whole site */
}
```

## 🌐 Deployment

The easiest way to deploy is with **[Vercel](https://vercel.com/new)**:

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Click **Deploy**. No configuration is needed.

Every later push to `main` redeploys the site automatically.

## 📬 Contact

**Yuvraj Singh Chandrawat**

- GitHub: [@yuvrajchandrawat-commits](https://github.com/yuvrajchandrawat-commits)
- LinkedIn: _add your link_
- Email: _add your email_

If you like this project, consider giving it a ⭐!

## 📄 License

This project is open source under the [MIT License](LICENSE). You're welcome to use it as inspiration for your own portfolio, but please don't present my personal content as your own.
