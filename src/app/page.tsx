export default function Home() {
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
        <div className="portrait">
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
          <h2>Featured case study</h2>
          <span>One project, two technical threads</span>
        </div>
        <article className="flagship">
          <div className="flagship-art">
            <span>RAKSHAK<span className="orange">.AI</span></span>
            <p>SIMULATED TRACE RESEARCH / 2026</p>
          </div>
          <div className="flagship-content">
            <p className="project-kicker">Educational research prototype · Simulated data only</p>
            <h3>Rakshak.AI</h3>
            <p className="flagship-intro">
              Exploring how synthetic vehicle-impact traces can be reviewed
              with transparent engineering and explicit safety boundaries.
              This is not a crash detector, medical tool, or emergency service.
            </p>
            <div className="case-study-grid">
              <section>
                <p className="section-label">01 / Engine</p>
                <h4>Sensor Sequence Engine &amp; Safety Contract</h4>
                <p>
                  A Node.js and Express sequence-analysis experiment with
                  world-frame IMU features, deterministic synthetic scenarios,
                  input validation, and explicit manual-review-only outcomes.
                </p>
                <div className="tags">
                  <span>Node.js</span><span>Express</span><span>World-frame IMU</span><span>90 tests passing</span>
                </div>
              </section>
              <section>
                <p className="section-label">02 / Workbench</p>
                <h4>Interactive Trace-Replay Workbench</h4>
                <p>
                  Replays synthetic traces with SVG waveform plots and an
                  in-memory offline retry queue. The workbench currently runs
                  locally with the project backend; the public Pages site is
                  the project overview, not the interactive workbench.
                </p>
                <div className="tags">
                  <span>SVG plots</span><span>Offline retry queue</span><span>GitHub Pages overview</span>
                </div>
              </section>
            </div>
            <div className="project-links">
              <a href="https://susantagautam55-cyber.github.io/Rakshak.AI/" target="_blank" rel="noopener noreferrer">Project site ↗</a>
              <a href="https://github.com/susantagautam55-cyber/Rakshak.AI" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>
              <a href="https://github.com/susantagautam55-cyber/Rakshak.AI/blob/main/A_STATE_TECHNICAL_REPORT.md" target="_blank" rel="noopener noreferrer">Technical report ↗</a>
              <a href="https://github.com/susantagautam55-cyber/Rakshak.AI/blob/main/SAFETY_CONTRACT.md" target="_blank" rel="noopener noreferrer">Safety contract ↗</a>
              <a href="https://github.com/susantagautam55-cyber/Rakshak.AI/blob/main/experiments/accident-detection/frontend/trace-replay.html" target="_blank" rel="noopener noreferrer">Trace-replay source ↗</a>
            </div>
          </div>
        </article>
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
