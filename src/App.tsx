
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Palette,
  Monitor,
  Menu,
  X,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";
import "./App.css"

const skills = [
  "React.js",
  "JavaScript ES6+",
  "TypeScript",
  "HTML5",
  "CSS3",
  "REST APIs",
  "Recharts",
  "Git & GitHub",
  "Figma",
  "Responsive Design",
  "Jenkins",
  "UI/UX Engineering",
];

const projects = [
  {
    number: "01",
    title: "Analytics Dashboard",
    category: "React · Recharts",
    description:
      "An interactive dashboard featuring data visualization, dynamic charts, reusable components and responsive layouts.",
    icon: "📊",
  },
  {
    number: "02",
    title: "Travel Booking Website",
    category: "HTML · CSS · JavaScript",
    description:
      "A responsive travel booking experience with destination cards, search functionality and booking forms.",
    icon: "✈️",
  },
  {
    number: "03",
    title: "E-commerce Website",
    category: "React · TypeScript",
    description:
      "A modern shopping experience featuring product filtering, search, wishlist and cart functionality.",
    icon: "🛍️",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          Rakshitha<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Skills", "Experience", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="intro">
            <span className="status-dot"></span>
            HELLO, I'M RAKSHITHA
          </p>

          <h1>
            Building digital
            <br />
            experiences with
            <br />
            <span>creativity & code.</span>
          </h1>

          <p className="hero-description">
            Frontend Developer passionate about building beautiful,
            responsive and user-friendly web applications using
            React.js and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Rakshitha-2707"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              Github
            </a>

            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              Linkedin
            </a>

            <a href="mailto:YOUR_EMAIL">
              <Mail />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-top">
              <span>✳ CREATIVE DEVELOPER</span>
              <span>2026</span>
            </div>

            <div className="visual-center">
              <div className="circle-shape">
                <Code2 size={85} strokeWidth={1} />
              </div>
              <h2>Design.</h2>
              <h2 className="outline-text">Develop.</h2>
              <h2>Deliver.</h2>
            </div>

            <div className="visual-bottom">
              <span>REACT DEVELOPER</span>
              <span>BASED IN INDIA ↗</span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            <Code2 size={17} /> React.js
          </div>

          <div className="floating-tag tag-two">
            <Palette size={17} /> UI/UX
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="section-label">01 / ABOUT ME</div>

        <div className="about-content">
          <h2>
            Turning ideas into
            <br />
            <span>meaningful experiences.</span>
          </h2>

          <div className="about-description">
            <p>
              I'm Rakshitha, a Frontend Developer with professional
              experience at Bosch Global Software Technologies.
              I enjoy creating intuitive user interfaces and
              transforming complex requirements into simple,
              engaging digital experiences.
            </p>

            <p>
              My interests lie at the intersection of frontend
              engineering and UI/UX design. I love building reusable
              components, interactive dashboards and responsive
              applications.
            </p>

            <a href="#contact" className="text-link">
              Let's collaborate <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="stats">
          <div>
            <h3>03+</h3>
            <p>Years of experience</p>
          </div>
          <div>
            <h3>12+</h3>
            <p>Technologies & tools</p>
          </div>
          <div>
            <h3>04+</h3>
            <p>Project experiences</p>
          </div>
        </div>
        <p className="stats-note">
          Experience and project figures are portfolio placeholders;
          update them to match your verified record.
        </p>
      </section>

      {/* SKILLS */}
      <section className="skills section" id="skills">
        <div className="section-label">02 / WHAT I WORK WITH</div>

        <h2 className="section-title">
          My technical <span>toolkit.</span>
        </h2>

        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life.
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <Monitor size={30} />
            <h3>Frontend Development</h3>
            <p>Building responsive and interactive web applications.</p>
            <div className="skill-tags">
              {skills.slice(0, 6).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="skill-card">
            <Palette size={30} />
            <h3>UI/UX Engineering</h3>
            <p>Creating intuitive interfaces with thoughtful design.</p>
            <div className="skill-tags">
              {["Figma", "Balsamiq", "Wireframing", "Responsive UI"].map(
                (skill) => (
                  <span key={skill}>{skill}</span>
                )
              )}
            </div>
          </div>

          <div className="skill-card">
            <Code2 size={30} />
            <h3>Development Tools</h3>
            <p>Tools and workflows for reliable development.</p>
            <div className="skill-tags">
              {["Git", "GitHub", "VS Code", "Jenkins", "REST APIs"].map(
                (skill) => (
                  <span key={skill}>{skill}</span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience section" id="experience">
        <div className="section-label">03 / MY JOURNEY</div>

        <h2 className="section-title">
          Professional <span>experience.</span>
        </h2>

        <div className="experience-card">
          <div className="experience-icon">
            <BriefcaseBusiness size={27} />
          </div>

          <div className="experience-info">
            <span className="experience-date">PREVIOUS EXPERIENCE</span>
            <h3>Frontend Developer / UI/UX Engineer</h3>
            <h4>Bosch Global Software Technologies</h4>

            <p>
              Worked on enterprise frontend applications, reusable
              React components, responsive interfaces, dashboards
              and backend API integration.
            </p>

            <ul>
              <li>Developed React-based application interfaces.</li>
              <li>Built reusable UI components and dynamic dashboards.</li>
              <li>Collaborated with UX, QA and backend teams.</li>
              <li>Contributed to UI improvements and application testing.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <div className="section-label">04 / SELECTED WORK</div>

        <div className="projects-heading">
          <h2 className="section-title">
            Things I've <span>built.</span>
          </h2>
          <p>Some projects showcasing my frontend development skills.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-art">
                <span>{project.icon}</span>
                <small>{project.number} / PROJECT</small>
              </div>

              <div className="project-details">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href="https://github.com/Rakshitha-2707" target="_blank" rel="noreferrer">
                  View on GitHub <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education section">
        <div className="section-label">05 / LEARNING</div>
        <div className="education-content">
          <GraduationCap size={34} />
          <div>
            <h2>Always learning. Always growing.</h2>
            <p>
              Continuously exploring modern frontend technologies,
              TypeScript, web performance and better user experiences.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <div className="section-label">06 / GET IN TOUCH</div>

        <h2>
          Have a project
          <br />
          in <span>mind?</span>
        </h2>

        <p>
          I'm always open to interesting opportunities,
          collaborations and conversations.
        </p>

        <a href="mailto:YOUR_EMAIL" className="primary-btn">
          Say Hello <Mail size={18} />
        </a>

        <div className="contact-socials">
          <a href="https://github.com/Rakshitha-2707" target="_blank" rel="noreferrer">
             GitHub
          </a>
          <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer">
             LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">Rakshitha<span>.</span></a>
        <p>Designed & developed with care © 2026 Rakshitha M</p>
        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
