import EdenDemo from "./EdenDemo";
import Signal from "./Signal";
import "./studio.css";
import { useEffect, useMemo, useState } from "react";

const githubProfileUrl = "https://github.com/jorgepri105-ux";
const portfolioSourceUrl = `${githubProfileUrl}/PorfolioWebJorgePrieto`;

export default function PortfolioJorgePrieto() {
  const [language, setLanguage] = useState("es");

  const content = useMemo(() => ({
    es: {
      badge: "Desarrollo web · Ciberseguridad",
      heroTitle: "Jorge Prieto",
      heroLead:
        "Desarrollador web con formación en ciberseguridad, experiencia en desarrollo de aplicaciones web y orientación a construir soluciones funcionales, seguras y bien presentadas.",
      viewProjects: "Ver proyectos",
      contact: "Contacto",
      languageButton: "EN",
      stats: [
        { label: "Especialidad", value: "Desarrollo + Seguridad" },
        { label: "Ubicación", value: "Madrid, España" },
        { label: "Stack", value: "Frontend, Backend y APIs" },
        { label: "Formación", value: "Técnico Superior en DAW" },
      ],
      aboutKicker: "Sobre mí",
      aboutTitle: "Perfil técnico con visión práctica",
      aboutParagraphs: [
        "Soy Técnico Superior en Desarrollo de Aplicaciones Web y he completado una formación profesional en ciberseguridad orientada a pentesting, auditoría informática, análisis de vulnerabilidades y respuesta ante ataques.",
        "He trabajado en Verne Technology Group en gestión de proyectos, desarrollo de aplicaciones web y apoyo en ciberseguridad empresarial. Busco seguir creciendo en entornos donde pueda combinar programación, análisis técnico, seguridad y experiencia de usuario.",
      ],
      skillsTitle: "Tecnologías y herramientas",
      experienceKicker: "Experiencia y formación",
      experienceTitle: "Base técnica y recorrido",
      experience: [
        {
          title: "Verne Technology Group",
          text: "Desarrollo de aplicaciones web, gestión de proyectos y apoyo en ciberseguridad en un entorno profesional de telecomunicaciones.",
        },
        {
          title: "Máster Profesional en Ciberseguridad y Asesoría Web",
          text: "Formación práctica en hacking, pentesting, auditoría informática, forense, gestión de identidades, análisis de sistemas e implementación de medidas de seguridad.",
        },
        {
          title: "Técnico Superior en Desarrollo de Aplicaciones Web",
          text: "Base sólida en desarrollo web, lógica de programación, bases de datos y construcción de aplicaciones funcionales.",
        },
      ],
      projectsTitle: "Proyectos",
      eden: {
        title: "Edén",
        status: "Proyecto personal en desarrollo",
        description:
          "Aplicación móvil para buscar habitación, encontrar compañeros de piso y publicar anuncios de vivienda compartida.",
        role:
          "Definí el producto y diseñé los flujos de búsqueda, publicación y contacto. Trabajo en la interfaz móvil y en su integración con Firebase.",
        features: [
          "Anuncios y búsqueda por barrio o universidad",
          "Favoritos, chat y propuestas de visita",
          "Autenticación y datos con Firebase",
        ],
      },
      sourceButton: "Ver código en GitHub",
      projects: [
        {
          title: "Auditorías web y análisis de vulnerabilidades",
          description:
            "Prácticas orientadas a identificar vulnerabilidades en servicios web, analizar riesgos y redactar informes claros para perfiles no técnicos.",
          tags: ["OWASP", "ZAP", "Pentesting", "Informes técnicos"],
        },
        {
          title: "Desarrollo de aplicaciones web",
          description:
            "Proyectos académicos y prácticos centrados en frontend, backend, APIs REST y bases de datos, con foco en funcionalidad y estructura limpia.",
          tags: ["JavaScript", "PHP", "Python", "SQL"],
        },
        {
          title: "Portfolio profesional en React",
          description:
            "Diseñé y desarrollé esta web personal con una interfaz adaptable a móvil y ordenador, un selector de idioma español e inglés y despliegue en Vercel.",
          tags: ["React", "Vite", "JavaScript", "Vercel"],
          url: portfolioSourceUrl,
        },
      ],
      languagesKicker: "Idiomas",
      languagesTitle: "Comunicación internacional",
      languages: [
        { name: "Inglés", level: "C1 · Alto hablado, escrito y lectura" },
        { name: "Francés", level: "B1 · Nivel medio / medio-alto" },
      ],
      contactKicker: "Contacto",
      contactTitle: "Disponible para nuevas oportunidades",
      emailButton: "Enviar email",
      languageLabel: "Switch to English",
    },
    en: {
      badge: "Web development · Cybersecurity",
      heroTitle: "Jorge Prieto",
      heroLead:
        "Web developer with cybersecurity training, experience in web application development, and a strong focus on building functional, secure, and well-presented solutions.",
      viewProjects: "View projects",
      contact: "Contact",
      languageButton: "ES",
      stats: [
        { label: "Specialty", value: "Development + Security" },
        { label: "Location", value: "Madrid, Spain" },
        { label: "Stack", value: "Frontend, Backend and APIs" },
        { label: "Education", value: "Higher Technician in Web Development" },
      ],
      aboutKicker: "About me",
      aboutTitle: "Technical profile with a practical mindset",
      aboutParagraphs: [
        "I hold a Higher Technician qualification in Web Application Development and I have completed professional cybersecurity training focused on pentesting, IT auditing, vulnerability analysis, and incident response.",
        "I have worked at Verne Technology Group in project management, web application development, and cybersecurity support. I am looking to continue growing in environments where I can combine programming, technical analysis, security, and user experience.",
      ],
      skillsTitle: "Technologies and tools",
      experienceKicker: "Experience and education",
      experienceTitle: "Technical background and journey",
      experience: [
        {
          title: "Verne Technology Group",
          text: "Web application development, project management, and cybersecurity support in a professional telecommunications environment.",
        },
        {
          title: "Professional Diploma in Cybersecurity and Web Advisory",
          text: "Hands-on training in hacking, pentesting, IT auditing, forensics, identity management, systems analysis, and security implementation.",
        },
        {
          title: "Higher Technician in Web Application Development",
          text: "Strong foundation in web development, programming logic, databases, and building functional applications.",
        },
      ],
      projectsTitle: "Projects",
      eden: {
        title: "Edén",
        status: "Personal project in development",
        description:
          "A mobile app for finding rooms and roommates and posting shared housing listings.",
        role:
          "I defined the product and designed the search, listing and messaging flows. I work on the mobile interface and its Firebase integration.",
        features: [
          "Listings and search by neighborhood or university",
          "Favorites, messaging and viewing requests",
          "Authentication and data with Firebase",
        ],
      },
      sourceButton: "View source on GitHub",
      projects: [
        {
          title: "Web audits and vulnerability analysis",
          description:
            "Practice projects focused on identifying vulnerabilities in web services, assessing risks, and writing clear reports for non-technical audiences.",
          tags: ["OWASP", "ZAP", "Pentesting", "Technical reports"],
        },
        {
          title: "Web application development",
          description:
            "Academic and practical projects focused on frontend, backend, REST APIs, and databases, with emphasis on functionality and clean structure.",
          tags: ["JavaScript", "PHP", "Python", "SQL"],
        },
        {
          title: "Professional portfolio in React",
          description:
            "I designed and built this responsive personal website, added a Spanish and English language switcher, and deployed it to Vercel.",
          tags: ["React", "Vite", "JavaScript", "Vercel"],
          url: portfolioSourceUrl,
        },
      ],
      languagesKicker: "Languages",
      languagesTitle: "International communication",
      languages: [
        { name: "English", level: "C1 · High spoken, written and reading level" },
        { name: "French", level: "B1 · Intermediate / upper-intermediate" },
      ],
      contactKicker: "Contact",
      contactTitle: "Open to new opportunities",
      emailButton: "Send email",
      languageLabel: "Cambiar a español",
    },
  }), []);

  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Angular",
    "Java",
    "PHP",
    "Python",
    ".NET / C#",
    "SQL",
    "MongoDB",
    "Figma",
    "WordPress",
    "Canva",
    "Git",
    "Azure DevOps",
    "Jenkins",
    "OWASP ZAP",
    "Wireshark",
    "Kali Linux",
  ];

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #081120;
          color: #e6eef8;
        }
        a { text-decoration: none; }
        button { font: inherit; }
        .portfolio {
          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 22%),
            radial-gradient(circle at left, rgba(14, 165, 233, 0.12), transparent 28%),
            linear-gradient(180deg, #081120 0%, #0b1324 45%, #0b1220 100%);
        }
        .container {
          width: min(1120px, calc(100% - 32px));
          margin: 0 auto;
        }
        .topbar {
          padding-top: 18px;
          display: flex;
          justify-content: flex-end;
        }
        .lang-switch {
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.05);
          color: #e8f0f8;
          border-radius: 14px;
          padding: 10px 14px;
          cursor: pointer;
          transition: transform .18s ease, background .18s ease, border-color .18s ease;
        }
        .lang-switch:hover {
          transform: translateY(-2px);
          border-color: rgba(34, 211, 238, 0.35);
          background: rgba(34, 211, 238, 0.08);
        }
        .hero {
          padding: 36px 0 72px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 36px;
          align-items: center;
        }
        .eyebrow {
          display: inline-block;
          padding: 10px 16px;
          border-radius: 999px;
          background: rgba(34, 211, 238, 0.10);
          border: 1px solid rgba(34, 211, 238, 0.22);
          color: #9be7f5;
          font-size: 0.92rem;
          margin-bottom: 18px;
        }
        h1 {
          margin: 0;
          font-size: clamp(2.6rem, 6vw, 4.8rem);
          line-height: 0.96;
          color: white;
        }
        .hero p.lead {
          margin: 22px 0 0;
          color: #bfd0e2;
          font-size: 1.18rem;
          line-height: 1.8;
          max-width: 760px;
        }
        .hero-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 32px;
        }
        .btn-primary,
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 22px;
          border-radius: 16px;
          font-weight: 700;
          transition: transform .18s ease, background .18s ease, border-color .18s ease;
        }
        .btn-primary {
          background: #35d6ee;
          color: #04101d;
          box-shadow: 0 12px 30px rgba(53, 214, 238, 0.18);
        }
        .btn-primary:hover,
        .btn-secondary:hover {
          transform: translateY(-2px);
        }
        .btn-secondary {
          color: #e8f0f8;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(255,255,255,0.04);
        }
        .hero-panel {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          padding: 18px;
          border-radius: 28px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.10);
          box-shadow: 0 18px 50px rgba(0,0,0,0.22);
          backdrop-filter: blur(8px);
        }
        .stat-card {
          padding: 20px;
          border-radius: 20px;
          background: rgba(7, 18, 34, 0.88);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .stat-card span {
          display: block;
          font-size: 0.95rem;
          color: #94a9bf;
          margin-bottom: 8px;
        }
        .stat-card strong {
          font-size: 1.1rem;
          line-height: 1.5;
          color: white;
        }
        section.section {
          padding: 84px 0;
        }
        .section-alt {
          background: rgba(255,255,255,0.03);
          border-top: 1px solid rgba(255,255,255,0.07);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .section-header {
          margin-bottom: 34px;
        }
        .section-kicker {
          margin: 0 0 10px;
          color: #7fe6f3;
          text-transform: uppercase;
          letter-spacing: .22em;
          font-size: .8rem;
          font-weight: 700;
        }
        h2 {
          margin: 0;
          font-size: clamp(2rem, 4vw, 3rem);
          line-height: 1.12;
          color: white;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 34px;
          align-items: start;
        }
        .about-text p {
          margin: 0 0 18px;
          color: #bfd0e2;
          line-height: 1.9;
          font-size: 1.03rem;
        }
        .card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 26px;
          padding: 28px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.15);
        }
        .card h3 {
          margin: 0 0 18px;
          font-size: 1.35rem;
          color: white;
        }
        .skills-list,
        .tag-list,
        .lang-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .skill-pill,
        .lang-pill {
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(34, 211, 238, 0.10);
          border: 1px solid rgba(34, 211, 238, 0.20);
          color: #daf8fc;
          font-size: .95rem;
          font-weight: 600;
        }
        .grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .info-card {
          border-radius: 26px;
          padding: 28px;
          background: rgba(8, 17, 32, 0.75);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .info-card h3,
        .project-card h3 {
          margin: 0 0 16px;
          font-size: 1.28rem;
          color: white;
        }
        .info-card p,
        .project-card p {
          margin: 0;
          line-height: 1.85;
          color: #bfd0e2;
        }
        .project-card {
          border-radius: 28px;
          padding: 28px;
          background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03));
          border: 1px solid rgba(255,255,255,0.08);
          transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;
        }
        .project-card:hover {
          transform: translateY(-4px);
          border-color: rgba(34, 211, 238, 0.36);
          box-shadow: 0 20px 40px rgba(0,0,0,0.16);
        }
        .project-featured {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
          gap: 30px;
          align-items: center;
          margin-bottom: 22px;
          border-color: #3a7466;
          background: linear-gradient(120deg, #16322f, #101c2c 80%);
        }
        .project-featured h3 {
          margin: 8px 0 14px;
          font-size: clamp(2.2rem, 5vw, 3.6rem);
          line-height: 1;
        }
        .project-featured .project-status {
          color: #a0efce;
          font-size: .88rem;
          font-weight: 700;
        }
        .project-featured .project-role { margin-top: 12px; }
        .project-features {
          margin: 0;
          padding: 18px 22px 18px 42px;
          border-radius: 20px;
          background: #101f2a;
          color: #e6eef8;
          line-height: 1.65;
        }
        .project-features li + li { margin-top: 10px; }
        .project-features li::marker { color: #a0efce; }
        .project-tags { margin-top: 18px; }
        .project-link {
          display: inline-block;
          margin-top: 18px;
          color: #9be7f5;
          text-decoration: underline;
          text-underline-offset: .2em;
        }
        .tag {
          padding: 8px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          color: #e6eef8;
          font-size: .82rem;
        }
        .contact-box {
          text-align: center;
          padding: 18px 0 6px;
        }
        @media (max-width: 920px) {
          .hero-grid,
          .about-grid,
          .grid-3,
          .project-featured {
            grid-template-columns: 1fr;
          }
          .hero {
            padding-top: 24px;
          }
        }
        @media (max-width: 640px) {
          .container {
            width: min(100% - 22px, 1120px);
          }
          .hero-panel {
            grid-template-columns: 1fr;
          }
          .btn-primary,
          .btn-secondary {
            width: 100%;
          }
          section.section {
            padding: 68px 0;
          }
        }
      `}</style>

      <div className="portfolio">
        <section className="hero" id="inicio">
          <div className="container topbar">
            <a className="signature" href="#inicio">JP<span>/</span> Dev</a>
            <nav><a href="#proyectos">{t.projectsTitle}</a><a href="#contacto">{t.contact}</a></nav>
            <button
              type="button"
              className="lang-switch"
              aria-label={t.languageLabel}
              onClick={() => setLanguage((prev) => (prev === "es" ? "en" : "es"))}
            >
              {t.languageButton}
            </button>
          </div>

          <div className="container hero-grid">
            <div>
              <div className="eyebrow">{t.badge}</div>
              <h1>{t.heroTitle}</h1>
              <p className="lead">{t.heroLead}</p>
              <div className="hero-actions">
                <a href="#proyectos" className="btn-primary">{t.viewProjects}</a>
                <a href="#contacto" className="btn-secondary">{t.contact}</a>
              </div>
            </div>

            <div className="hero-panel">
              <Signal language={language} />
              {t.stats.map((item) => (
                <div key={item.label} className="stat-card">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="section">
          <div className="container">
            <div className="section-header">
              <h2>{t.projectsTitle}</h2>
            </div>
            <article className="project-card project-featured">
              <div>
                <p className="project-status">{t.eden.status}</p>
                <h3>{t.eden.title}</h3>
                <p>{t.eden.description}</p>
                <p className="project-role">{t.eden.role}</p>
                <div className="tag-list project-tags">
                  {["React Native", "Expo", "TypeScript", "Firebase"].map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <EdenDemo language={language} />
            </article>
            <div className="grid-3">
              {t.projects.map((project) => (
                <article key={project.title} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  {project.url && (
                    <a href={project.url} className="project-link">{t.sourceButton}</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="section">
          <div className="container about-grid">
            <div className="about-text">
              <div className="section-header">
                <p className="section-kicker">{t.aboutKicker}</p>
                <h2>{t.aboutTitle}</h2>
              </div>
              {t.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="card">
              <h3>{t.skillsTitle}</h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <p className="section-kicker">{t.experienceKicker}</p>
              <h2>{t.experienceTitle}</h2>
            </div>

            <div className="grid-3">
              {t.experience.map((item) => (
                <article key={item.title} className="info-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <p className="section-kicker">{t.languagesKicker}</p>
              <h2>{t.languagesTitle}</h2>
            </div>
            <div className="lang-list">
              {t.languages.map((item) => (
                <span key={item.name} className="lang-pill">
                  {item.name}: {item.level}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section section-alt">
          <div className="container contact-box">
            <div className="section-header">
              <p className="section-kicker">{t.contactKicker}</p>
              <h2>{t.contactTitle}</h2>
            </div>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a href="mailto:jorgepri105@gmail.com" className="btn-primary">{t.emailButton}</a>
              <a href={githubProfileUrl} className="btn-secondary">GitHub</a>
            </div>
            <address className="contact-details">
              <strong>Jorge Prieto Arias</strong>
              <span>{language === "es" ? "Desarrollador Full Stack · Madrid, España" : "Full Stack Developer · Madrid, Spain"}</span>
              <a href="mailto:jorgepri105@gmail.com">jorgepri105@gmail.com</a>
            </address>
          </div>
        </section>
      </div>
    </>
  );
}
