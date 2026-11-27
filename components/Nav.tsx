"use client";

import { useState } from "react";

const items = ["about", "projects", "experience", "skills", "contact"];

export default function Nav({ name, resumeUrl }: { name: string; resumeUrl?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href="#top" className="logo mono">
        <span className="accent">~/</span>{name}
      </a>
      <button className="menu-btn mono" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? "close" : "menu"}
      </button>
      <nav className={open ? "open" : ""}>
        {items.map((item, i) => (
          <a key={item} href={`#${item}`} className="mono" onClick={() => setOpen(false)}>
            <span className="accent">0{i + 1}.</span> {item}
          </a>
        ))}
        {resumeUrl && (
          <a href={resumeUrl} className="btn small mono" target="_blank" rel="noreferrer">
            resume
          </a>
        )}
      </nav>
    </header>
  );
}
