import { useState, type ReactNode } from "react";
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
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import "./App.css";

const profile = {
  name: "Rakshitha Munikrishna",
  shortName: "Rakshitha",
  email: "rakshithamunikrishna@gmail.com",
  github: "https://github.com/Rakshitha-2707",
  linkedin:
    "https://www.linkedin.com/in/rakshitha-munikrishna-43ba3722b/",
  location: "Bengaluru, India",
};

const navigation = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact",
];

const skillGroups = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, interactive and maintainable web applications.",
    icon: Monitor,
    skills: [
      "React.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Recharts",
      "Responsive Design",
    ],
  },
  {
    title: "UI/UX Engineering",
    description:
      "Translating design concepts into intuitive and accessible interfaces.",
    icon: Palette,
    skills: [
      "Figma",
      "Balsamiq",
      "Wireframing",
      "Prototyping",
      "UI Implementation",
      "Human-Centred Design",
    ],
  },
  {
    title: "Tools & Workflow",
    description:
      "Working with development tools and collaborative engineering workflows.",
    icon: Code2,
    skills: [
      "Git",
      "GitHub",
      "Jenkins",
      "VS Code",
      "Agile",
      "Debugging",
      "GitHub Copilot",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "AssessPro",
    category: "Enterprise Application · React.js",
    icon: "📊",
    description:
      "Contributed to building an enterprise assessment application from scratch, focusing on reusable React components, structured workflows and intuitive user interfaces.",
    highlights: [
      "Developed reusable frontend components.",
      "Implemented application interfaces and workflows.",
      "Worked on responsive layouts and usability improvements.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "CSS"],
    type: "Enterprise Project",
  },
  {
    number: "02",
    title: "QA Dashboard",
    category: "Data Visualization · Recharts",
    icon: "📈",
    description:
      "Worked on dashboard interfaces for quality assurance activities, including data visualization and analytical views for Pattern Analysis and V-Model-related information.",
    highlights: [
      "Implemented interactive chart visualizations.",
      "Worked with Recharts and dynamic data.",
      "Improved dashboard usability and information presentation.",
    ],
    technologies: ["React.js", "Recharts", "JavaScript", "CSS"],
    type: "Enterprise Project",
  },
  {
    number: "03",
    title: "Process Compliance Check",
    category: "Automation · Frontend Engineering",
    icon: "⚙️",
    description:
      "Contributed to an AI-assisted automation proof of concept involving RTC review and automated RTC creation workflows.",
    highlights: [
      "Contributed to automation use-case exploration.",
      "Worked on RTC review and automated creation concepts.",
      "Participated in feasibility and effort estimation.",
    ],
    technologies: ["React.js", "JavaScript", "AI Automation"],
    type: "Proof of Concept",
  },
  {
    number: "04",
    title: "QA Checks App",
    category: "Frontend Development · Enterprise",
    icon: "✓",
    description:
      "Worked on application interfaces supporting quality checks and structured validation workflows.",
    highlights: [
      "Developed and improved frontend interfaces.",
      "Worked on reusable UI elements.",
      "Supported application validation and usability.",
    ],
    technologies: ["React.js", "JavaScript", "HTML", "CSS"],
    type: "Enterprise Project",
  },
  {
    number: "05",
    title: "Process Library",
    category: "UI Engineering · Enterprise",
    icon: "📚",
    description:
      "Contributed to a process-oriented application experience with a focus on presenting structured information through clear and usable interfaces.",
    highlights: [
      "Worked on frontend implementation.",
      "Focused on information presentation and usability.",
      "Collaborated with cross-functional teams.",
    ],
    technologies: ["React.js", "JavaScript", "UI/UX"],
    type: "Enterprise Project",
  },
];

const experiences = [
  {
    period: "JAN 2024 — DEC 2026",
    title: "Frontend Developer / UI/UX Engineer",
    company: "Bosch Global Software Technologies",
    type: "Full-time",
    description:
      "Worked on enterprise frontend applications, building React-based interfaces, interactive dashboards and reusable components while collaborating with UX, QA, backend and business teams.",
    responsibilities: [
      "Developed enterprise web application interfaces using React.js and JavaScript.",
      "Built reusable UI components and responsive application layouts.",
      "Implemented data visualization using Recharts.",
      "Integrated frontend applications with REST APIs.",
      "Contributed to UI/UX implementation and design improvements.",
      "Participated in Agile development, debugging and functional validation.",
      "Mentored and supported four team members.",
    ],
  },
  {
    period: "MAR 2023 — DEC 2023",
    title: "Internship",
    company: "Bosch Global Software Technologies",
    type: "Internship",
    description:
      "Gained practical experience in enterprise software development, frontend engineering and UI/UX implementation while working in a collaborative development environment.",
    responsibilities: [
      "Developed foundational frontend development skills.",
      "Worked with web technologies and UI implementation.",
      "Collaborated with team members on development activities.",
      "Built experience with enterprise development workflows.",
    ],
  },
];

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span> / {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Rakshitha<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="intro">
              <span className="status-dot" />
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
              Frontend Developer and UI/UX Engineer with nearly
              four years of combined internship and professional
              experience at Bosch Global Software Technologies.
              Passionate about creating responsive applications,
              reusable React components and intuitive user
              experiences.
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
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} /> GitHub
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} /> LinkedIn
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
              >
                <Mail size={19} />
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
                <span>INDIA ↗</span>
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
          <SectionLabel number="01">ABOUT ME</SectionLabel>

          <div className="about-content">
            <h2>
              Turning ideas into
              <br />
              <span>meaningful experiences.</span>
            </h2>

            <div className="about-description">
              <p>
                I'm Rakshitha Munikrishna, a Frontend Developer
                and UI/UX Engineer based in Bengaluru, India.
                I have nearly four years of combined internship
                and full-time experience at Bosch Global
                Software Technologies.
              </p>

              <p>
                My experience includes developing enterprise
                React applications, building reusable components,
                creating interactive dashboards and translating
                design concepts into functional interfaces.
              </p>

              <p>
                I enjoy combining engineering and design to
                create applications that are visually engaging,
                accessible and easy to use. I'm continuously
                expanding my knowledge of modern frontend
                technologies and web development practices.
              </p>

              <a href="#contact" className="text-link">
                Let's collaborate <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="stats">
            <div>
              <h3>3+</h3>
              <p>Years full-time experience</p>
            </div>

            <div>
              <h3>5+</h3>
              <p>Enterprise project experiences</p>
            </div>

            <div>
              <h3>12+</h3>
              <p>Technologies & tools</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section" id="skills">
          <SectionLabel number="02">WHAT I WORK WITH</SectionLabel>

          <h2 className="section-title">
            My technical <span>toolkit.</span>
          </h2>

          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life.
          </p>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="skill-card" key={group.title}>
                  <Icon size={30} strokeWidth={1.5} />

                  <h3>{group.title}</h3>
                  <p>{group.description}</p>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="experience section" id="experience">
          <SectionLabel number="03">MY JOURNEY</SectionLabel>

          <h2 className="section-title">
            Professional <span>experience.</span>
          </h2>

          <p className="section-subtitle">
            My professional journey at Bosch Global Software
            Technologies.
          </p>

          <div className="experience-company">
            <div className="company-heading">
              <div className="experience-icon">
                <BriefcaseBusiness size={27} />
              </div>

              <div>
                <h3>Bosch Global Software Technologies</h3>
                <p>Bengaluru, India · March 2023 – December 2026</p>
              </div>
            </div>

            <div className="timeline">
              {experiences.map((experience) => (
                <article
                  className="timeline-item"
                  key={experience.period}
                >
                  <div className="timeline-dot" />

                  <div className="experience-info">
                    <span className="experience-date">
                      {experience.period}
                    </span>

                    <span className="employment-type">
                      {experience.type}
                    </span>

                    <h3>{experience.title}</h3>

                    <p>{experience.description}</p>

                    <ul>
                      {experience.responsibilities.map(
                        (responsibility) => (
                          <li key={responsibility}>
                            {responsibility}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section" id="projects">
          <SectionLabel number="04">SELECTED WORK</SectionLabel>

          <div className="projects-heading">
            <h2 className="section-title">
              Things I've <span>worked on.</span>
            </h2>

            <p>
              A selection of enterprise applications and
              development initiatives from my professional
              experience.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <div className="project-art">
                  <span>{project.icon}</span>
                  <small>{project.number} / PROJECT</small>
                </div>

                <div className="project-details">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <button
                    className="project-expand"
                    onClick={() =>
                      setExpandedProject(
                        expandedProject === project.number
                          ? null
                          : project.number
                      )
                    }
                    aria-expanded={
                      expandedProject === project.number
                    }
                  >
                    {expandedProject === project.number
                      ? "Show less"
                      : "View contributions"}

                    <ArrowUpRight size={17} />
                  </button>

                  {expandedProject === project.number && (
                    <div className="project-highlights">
                      <strong>{project.type}</strong>

                      <ul>
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="project-note">
            These are professional enterprise projects.
            Detailed implementation information and confidential
            source code are not publicly shared.
          </p>
        </section>

        {/* LEARNING */}
        <section className="education section" id="learning">
          <SectionLabel number="05">CONTINUOUS LEARNING</SectionLabel>

          <div className="education-content">
            <GraduationCap size={38} />

            <div>
              <h2>Always learning. Always growing.</h2>

              <p>
                Currently strengthening my knowledge of
                TypeScript, advanced React concepts, JavaScript,
                frontend architecture, web performance and
                modern development practices.
              </p>
            </div>

            <Sparkles size={28} className="learning-sparkle" />
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <SectionLabel number="06">GET IN TOUCH</SectionLabel>

          <h2>
            Have an opportunity
            <br />
            in <span>mind?</span>
          </h2>

          <p>
            I'm open to exciting Frontend Developer, React
            Engineer and UI/UX Engineering opportunities.
            Let's connect and create something meaningful.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="primary-btn"
          >
            Say Hello <Mail size={18} />
          </a>

          <div className="contact-socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} /> GitHub
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={18} /> LinkedIn
            </a>

            <a href={`mailto:${profile.email}`}>
              <Mail size={18} /> Email
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          Rakshitha<span>.</span>
        </a>

        <p>
          Designed & developed with care ©{" "}
          {new Date().getFullYear()} Rakshitha Munikrishna
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
