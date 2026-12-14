import { useState } from "react";

const projects = [
  {
    name: "AI Log Analyzer",
    category: "Cybersecurity · Python",
    description:
      "A Flask web app that parses server logs, flags suspicious activity, and summarizes security findings.",
    tags: ["Python", "Flask", "Log analysis"],
    href: "https://github.com/CCRT2/AI-Log-Analyzer",
  },
  {
    name: "Cyber Evolution Initiative",
    category: "Cybersecurity research",
    description:
      "An evidence-first research initiative studying how cyberspace changes and whether its history can help defenders anticipate threats.",
    tags: ["Research", "Threat evolution", "Documentation"],
    href: "https://github.com/CCRT2/Cyber-Evolution-Initiative",
  },
  {
    name: "Active Directory Home Lab",
    category: "Systems · Networking",
    description:
      "A documented virtual lab exploring Windows Server, Active Directory, a Windows client, Kali Linux, DNS, and DHCP.",
    tags: ["Active Directory", "Windows Server", "VMware"],
    href: "https://github.com/CCRT2/Active-Directory-Home-Lab",
  },
  {
    name: "25–20–10 Neural Network",
    category: "Software · AI",
    description:
      "An in-development feedforward network that classifies digits drawn as 5×5 binary grids.",
    tags: ["Neural networks", "Python", "Machine learning"],
    href: "https://github.com/CCRT2/25---20---10-Neural-Network",
  },
  {
    name: "CyberForge",
    category: "Cybersecurity · Open source",
    description:
      "A community-oriented cybersecurity hub bringing together labs, learning resources, datasets, and tools.",
    tags: ["Security", "Learning resources", "Open source"],
    href: "https://github.com/CCRT2/CyberForge",
  },
];

const skillGroups = [
  {
    name: "Software & AI",
    items: ["Python", "Flask", "Pandas", "Neural networks"],
  },
  {
    name: "Security",
    items: ["Log analysis", "Security research", "Defensive security"],
  },
  {
    name: "Systems & networking",
    items: ["Linux", "Windows Server", "Active Directory", "DNS & DHCP", "VMware"],
  },
];

const experience = [
  {
    title: "Cybersecurity research",
    subtitle: "Cyber Evolution Initiative",
    description:
      "Documenting an evidence-first research project on how cyber capabilities emerge, change, and spread.",
    href: "https://github.com/CCRT2/Cyber-Evolution-Initiative",
  },
  {
    title: "Systems administration lab",
    subtitle: "Active Directory Home Lab",
    description:
      "Building and documenting a virtual environment with Windows Server, Active Directory, DNS, DHCP, and Linux.",
    href: "https://github.com/CCRT2/Active-Directory-Home-Lab",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
    </svg>
  );
}

function SectionHeading({ description, eyebrow, id, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu}>
        <span className="wordmark-mark" aria-hidden="true">
          C
        </span>
        <span>Cohen Marley Cox</span>
      </a>
      <button
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
      </button>
      <nav
        aria-label="Primary navigation"
        className={`primary-navigation${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        {navItems.map(([label, href]) => (
          <a href={href} key={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a
          className="nav-github"
          href="https://github.com/CCRT2"
          rel="noreferrer"
          target="_blank"
        >
          GitHub <ArrowIcon />
        </a>
      </nav>
    </header>
  );
}

function ProjectCard({ project, index }) {
  return (
    <a
      aria-label={`${project.name} — view GitHub repository`}
      className="project-card"
      href={project.href}
      rel="noreferrer"
      target="_blank"
    >
      <div className="project-topline">
        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="project-category">{project.category}</span>
        <ArrowIcon />
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul aria-label="Project technologies and topics" className="tag-list">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </a>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div aria-hidden="true" className="ambient ambient-one" />
      <div aria-hidden="true" className="ambient ambient-two" />
      <SiteHeader />

      <main id="main">
        <section aria-labelledby="hero-title" className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Aspiring software developer & cybersecurity professional
            </p>
            <h1 id="hero-title">
              Curious about systems.
              <span>Building what’s next.</span>
            </h1>
            <p className="hero-description">
              I’m Cohen Marley Cox. I’m interested in cybersecurity, software,
              artificial intelligence, Linux, and the infrastructure that
              connects it all.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my projects <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href="mailto:cohencox25@gmail.com">
                Get in touch <ArrowIcon />
              </a>
            </div>
          </div>
          <aside aria-label="Current interests" className="hero-aside">
            <p className="aside-label">Current interests</p>
            <ul>
              <li><span>01</span>Cybersecurity</li>
              <li><span>02</span>Software engineering</li>
              <li><span>03</span>Artificial intelligence</li>
              <li><span>04</span>Linux & infrastructure</li>
            </ul>
            <a href="https://github.com/CCRT2" rel="noreferrer" target="_blank">
              github.com/CCRT2 <ArrowIcon />
            </a>
          </aside>
          <a aria-label="Scroll to about section" className="scroll-cue" href="#about">
            <span />
          </a>
        </section>

        <section aria-labelledby="about-title" className="section page-width" id="about">
          <div className="about-grid">
            <SectionHeading
              description="I’m an aspiring software developer and cybersecurity professional, learning by exploring how technology works from the application down to the systems beneath it."
              eyebrow="About"
              id="about-title"
              title="Interested in the whole stack."
            />
            <div className="about-detail">
              <p>
                My interests include building useful software, understanding
                defensive security, experimenting with AI, and getting hands-on
                with Linux, networking, and infrastructure.
              </p>
              <p>
                I’m focused on growing through practical projects, careful
                experimentation, and sharing what I learn along the way.
              </p>
              <a className="text-link" href="#experience">
                See what I’ve been exploring <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-title" className="section section-projects" id="projects">
          <div className="page-width">
            <SectionHeading
              description="A selection of public projects, linked to their source repositories."
              eyebrow="Selected work"
              id="projects-title"
              title="Built, studied, and explored."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard index={index} key={project.name} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="skills-title" className="section page-width" id="skills">
          <SectionHeading
            description="Tools and topics represented in my projects and areas of interest—not a list of certifications."
            eyebrow="Skills & interests"
            id="skills-title"
            title="A growing toolkit."
          />
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.name}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.name}</h3>
                <ul className="tag-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="experience-title"
          className="section section-experience"
          id="experience"
        >
          <div className="page-width">
            <SectionHeading
              description="Hands-on learning through projects, research, and lab work."
              eyebrow="Experience & activities"
              id="experience-title"
              title="Learning by doing."
            />
            <div className="experience-list">
              {experience.map((item, index) => (
                <a
                  className="experience-item"
                  href={item.href}
                  key={item.title}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="experience-index">0{index + 1}</span>
                  <div>
                    <p className="experience-subtitle">{item.subtitle}</p>
                    <h3>{item.title}</h3>
                    <p className="experience-description">{item.description}</p>
                  </div>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s make something useful.</h2>
            <p>
              Have a project, question, or interesting systems problem? I’d be
              glad to hear from you.
            </p>
            <div className="contact-links">
              <a className="button button-primary" href="mailto:cohencox25@gmail.com">
                Email me <ArrowIcon />
              </a>
              <a
                className="contact-link"
                href="https://github.com/CCRT2"
                rel="noreferrer"
                target="_blank"
              >
                GitHub <ArrowIcon />
              </a>
              <a
                className="contact-link"
                href="/Cohen_Cox_Resume_Updated.pdf"
                download
              >
                Résumé <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <span>© {new Date().getFullYear()} Cohen Marley Cox</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
