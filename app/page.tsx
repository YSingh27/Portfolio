import { profile, projects, experience, skills } from "@/data/portfolio";
import Typewriter from "@/components/Typewriter";
import Nav from "@/components/Nav";
import Year from "@/components/Year";

function SectionTitle({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="section-title">
      <span className="accent mono">{n}.</span> {title}
      <span className="rule" />
    </h2>
  );
}

export default function Home() {
  const links = [
    { label: "GitHub", href: profile.socials.github },
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "Twitter", href: profile.socials.twitter },
  ].filter((l) => l.href);

  return (
    <>
      <Nav name={profile.handle} resumeUrl={profile.resumeUrl} />
      <main className="container">
        {/* Hero */}
        <section className="hero" id="top">
          <p className="mono accent">$ whoami</p>
          <h1>{profile.name}.</h1>
          <h3 className="mono">
            <Typewriter text={profile.role} />
          </h3>
          <p className="lead">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href="#projects">View my work</a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>Get in touch</a>
          </div>
        </section>

        {/* About */}
        <section id="about">
          <SectionTitle n="01" title="About" />
          <div className="about-grid">
            <div>
              {profile.about.map((p, i) => (
                <p key={i} className="muted">{p}</p>
              ))}
            </div>
            <div className="terminal">
              <div className="terminal-bar"><span /><span /><span /></div>
              <pre className="mono">
{`const me = {
  name: "${profile.name.split(" ")[0]}",
  role: "${profile.role}",
  location: "${profile.location}",
  experience: "2.5+ years",
  focus: ["AI agents", "LLM evals", "RAG"],
};`}
              </pre>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <SectionTitle n="02" title="Projects" />
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className={`card${p.featured ? " featured" : ""}`}>
                <div className="card-head">
                  <span className="mono accent folder">{"{ }"}</span>
                  <div className="card-links mono">
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer">code ↗</a>}
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">live ↗</a>}
                  </div>
                </div>
                <h3>{p.title}</h3>
                <p className="muted">{p.description}</p>
                <ul className="tags mono">
                  {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience">
          <SectionTitle n="03" title="Experience" />
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.company}>
                <p className="mono muted small">{e.period}</p>
                <h3>
                  {e.role} <span className="accent">@ {e.company}</span>
                </h3>
                <ul className="points">
                  {e.points.map((pt) => <li key={pt} className="muted">{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="skills">
          <SectionTitle n="04" title="Skills" />
          <div className="skills">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="skill-group">
                <p className="mono accent small">// {group.toLowerCase()}</p>
                <ul className="tags mono">
                  {items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact">
          <p className="mono accent">05. What&apos;s next?</p>
          <h2>Let&apos;s build something.</h2>
          <p className="muted">
            I&apos;m open to new opportunities and collaborations. Whether you have a question or
            just want to say hi, my inbox is open.
          </p>
          <a className="btn" href={`mailto:${profile.email}`}>Say hello</a>
          <ul className="socials mono">
            {links.map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="mono muted small">
        Built with Next.js by {profile.name} · <Year fallback={new Date().getFullYear()} />
      </footer>
    </>
  );
}
