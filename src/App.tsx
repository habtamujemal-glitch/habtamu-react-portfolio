import "./App.css";

interface SkillCategory {
  title: string;
  items: string[];
}

interface Project {
  tag: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel: string;
  isExternal?: boolean;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["HTML5", "CSS3", "JavaScript", "C++", "Java"],
  },
  {
    title: "Tools & Workflow",
    items: ["Git & GitHub", "VS Code", "Dev C++", "Acode"],
  },
  {
    title: "Concepts",
    items: [
      "Responsive Web Design",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
    ],
  },
];

const projects: Project[] = [
  {
    tag: "C++ Application",
    title: "Hotel Reservation Management System",
    description:
      "A console-based hotel system for Central Hotel Jimma. Features password-protected operations, room availability tracking, and file persistence.",
    tech: ["C++", "File I/O", "STL"],
    link: "https://github.com/habtamujemal-glitch/-Hotel-Reservation-System-",
    linkLabel: "View Source Code ->",
    isExternal: true,
  },
  {
    tag: "Web Design",
    title: "Personal Portfolio Website",
    description:
      "A fully responsive, modern web portfolio crafted with React, TypeScript, and custom CSS3 styles.",
    tech: ["React", "TypeScript", "CSS3"],
    link: "#",
    linkLabel: "Live Project ->",
    isExternal: false,
  },
];

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="logo">
            Habtamu<span>.dev</span>
          </a>
          <ul className="nav-links">
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact" className="btn-nav">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="badge">Available for Projects</span>
            <h1>
              Hi, I&apos;m <span className="highlight">Habtamu Jemal</span>
            </h1>
            <h2>Software Engineering Student &amp; Developer</h2>
            <p>
              I build clean, responsive, and user-friendly web applications
              alongside technical software solutions in C++ and Java.
            </p>
            <div className="hero-btns">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/habtamu.jpg" alt="Habtamu Jemal Profile Picture" />
          </div>
        </div>
      </header>

      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a 3rd-year Software Engineering student at{" "}
                <strong>Jimma University</strong>. I am passionate about solving
                practical problems through structured software architecture,
                dynamic web development, and algorithms.
              </p>
              <p>
                When I&apos;m not coding, I continuously explore new developer
                workflows, modern UI patterns, and version control tools to
                refine my projects.
              </p>
            </div>
            <div className="about-card">
              <h3>Quick Info</h3>
              <ul>
                <li>
                  <strong>Location:</strong> Jimma / Meki, Ethiopia
                </li>
                <li>
                  <strong>Education:</strong> B.Sc. Software Engineering
                </li>
                <li>
                  <strong>Focus:</strong> Web Dev &amp; OOP
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section bg-alt">
        <div className="container">
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <div className="skills-grid">
            {skillCategories.map((category) => (
              <div className="skill-category" key={category.title}>
                <h3>{category.title}</h3>
                <div className="tags">
                  {category.items.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <div className="project-card" key={project.title}>
                <div className="project-header">
                  <span className="project-tag">{project.tag}</span>
                  <h3>{project.title}</h3>
                </div>
                <div className="project-body">
                  <p>{project.description}</p>
                  <ul className="project-tech">
                    {project.tech.map((techItem) => (
                      <li key={techItem}>{techItem}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-footer">
                  <a
                    href={project.link}
                    target={project.isExternal ? "_blank" : undefined}
                    rel={project.isExternal ? "noreferrer" : undefined}
                    className="project-link"
                  >
                    {project.linkLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-alt">
        <div className="container">
          <div className="contact-box">
            <h2>Let&apos;s Work Together</h2>
            <p>Feel free to reach out through any of the platforms below:</p>
            <div className="contact-details">
              <p>
                Email:{" "}
                <a href="mailto:habtamujemal170@gmail.com">
                  habtamujemal170@gmail.com
                </a>
              </p>
              <p>
                Phone: +251 964 332 240 / +251 717 797 341
              </p>
              <p>
                LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com/in/habtamu-jemal-a61222391"
                  target="_blank"
                  rel="noreferrer"
                >
                  Habtamu Jemal
                </a>
              </p>
              <p>
                Telegram:{" "}
                <a
                  href="https://t.me/Habtamu_J"
                  target="_blank"
                  rel="noreferrer"
                >
                  @Habtamu_J
                </a>
              </p>
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <a
                href="mailto:habtamujemal170@gmail.com"
                className="btn btn-primary"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} Habtamu Jemal. Built with React
          &amp; TypeScript.
        </p>
      </footer>
    </>
  );
}

export default App;
