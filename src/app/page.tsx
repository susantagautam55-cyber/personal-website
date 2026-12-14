export default function Home() {
  const projects = [
    {
      title: "Rakshak",
      description: "One place to reach a doctor, find medicine, and get help when every minute matters. The technical experiment explores simulated accident detection as part of a connected-care vision.",
      tags: ["Node.js", "Express.js", "Gemini API", "Twilio"],
      url: "https://susantagautam55-cyber.github.io/Rakshak.AI/",
    },
    {
      title: "Project Two",
      description: "A second project that demonstrates your problem-solving and development skills.",
      tags: ["React", "Node.js"],
    },
    {
      title: "Cybersecurity Lab",
      description: "Document your OSCP preparation, security research, and practical lab work.",
      tags: ["Linux", "Security"],
    },
  ];

  const skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Linux",
    "Git",
    "Cybersecurity",
  ];

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#" aria-label="Susanta Gautam home">
          SG<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1>Susanta<br />Gautam<span>.</span></h1>
          <p className="role">Full-Stack Developer</p>
          <p className="intro">
            A computer science enthusiast working toward cybersecurity through
            OSCP, with a passion for building complete full-stack applications.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View my work</a>
            <a className="button secondary" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="portrait" aria-label="Portfolio profile placeholder">
          <div className="portrait-ring">
            <img src="/personal-website/profile.png" alt="Susanta Gautam" />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <p className="section-label">01 / About</p>
        <div className="about-grid">
          <h2>Building for the web.<br />Growing into security.</h2>
          <div>
            <p>
              I develop modern, responsive web experiences and continuously
              expand my understanding of cybersecurity. My goal is to combine
              strong software engineering with practical security knowledge.
            </p>
            <div className="skills">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <p className="section-label">02 / Projects</p>
        <div className="section-heading">
          <h2>Selected work</h2>
          <span>Featured projects</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-art art-${index + 1}`}>
                <span>0{index + 1}</span>
              </div>
              <h3>
                {"url" in project ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    {project.title} ↗
                  </a>
                ) : project.title}
              </h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">03 / Contact</p>
        <h2>Have a project or idea?</h2>
        <p>Let&apos;s build something useful and memorable together.</p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <a className="button primary" href="mailto:susantagautam55@gmail.com">
            Email me
          </a>
          <a className="button secondary" href="https://www.linkedin.com/in/susanta-gautam-433190387" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <span>© 2026 Susanta Gautam</span>
        <a href="https://github.com/susantagautam55-cyber">GitHub ↗</a>
      </footer>
    </main>
  );
}
