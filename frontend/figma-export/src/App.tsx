import { useEffect, useState } from "react";

const services = [
  {
    number: "01",
    title: "Digital experiences",
    copy: "Websites and digital experiences shaped around your brand, audience and business goals.",
    tags: ["Strategy", "UX/UI", "Motion"],
  },
  {
    number: "02",
    title: "Product engineering",
    copy: "Digital products and platforms developed around product requirements and integrations.",
    tags: ["React", "Commerce", "CMS"],
  },
  {
    number: "03",
    title: "Brand systems",
    copy: "Visual identities, art direction and digital assets for consistent brand expression.",
    tags: ["Identity", "Art direction", "Systems"],
  },
];

const projects = [
  {
    title: "Aether Habitat",
    type: "Concept study · Real estate · Digital flagship",
    className: "project-aether",
    mark: "A",
  },
  {
    title: "Kōhī Culture",
    type: "Concept study · Hospitality · Commerce",
    className: "project-kohi",
    mark: "K",
  },
  {
    title: "Nova Health",
    type: "Concept study · Healthcare · Product",
    className: "project-nova",
    mark: "N",
  },
];

const mobileNavigation = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

const process = [
  ["01", "Ignite", "Align on the goals, audience and project scope."],
  ["02", "Shape", "Define the strategy and creative direction."],
  ["03", "Build", "Design and develop the agreed experience."],
  ["04", "Launch", "Prepare the release and outline next steps."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function EmberModel() {
  return (
    <div className="model-stage" aria-hidden="true">
      <div className="model-shadow" />
      <div className="model-wrap">
        <div className="orb-core">
          <div className="orb-highlight" />
          <div className="orb-cut orb-cut-one" />
          <div className="orb-cut orb-cut-two" />
        </div>
        <div className="orbit orbit-one">
          <i />
        </div>
        <div className="orbit orbit-two">
          <i />
        </div>
        <div className="orbit orbit-three">
          <i />
        </div>
        <div className="spark spark-one" />
        <div className="spark spark-two" />
        <div className="spark spark-three" />
      </div>
      <span className="model-caption">Our digital core / 001</span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-shell">
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Angaar Labs home">
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          <span>
            ANGAAR<small>LABS</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">Studio</a>
        </nav>
        <a className="nav-cta" href="#contact">
          Start a project <Arrow diagonal />
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        {mobileNavigation.map(({ label, href }) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </div>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" />
          <div className="ambient ambient-one" />
          <div className="ambient ambient-two" />
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> Creative studio · Strategy / Design / Technology
            </div>
            <h1>
              <span>We build</span>
              <span>
                digital <em>fire.</em>
              </span>
            </h1>
            <p>Strategy, design and technology for digital experiences and brand systems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore our work <Arrow />
              </a>
              <a className="text-link" href="#services">
                What we do <Arrow diagonal />
              </a>
            </div>
          </div>
          <EmberModel />
          <div className="hero-foot">
            <span>Scroll to discover</span>
            <div className="scroll-line">
              <i />
            </div>
            <span>Crafted with intent</span>
          </div>
        </section>

        <section className="ticker" aria-label="Industry concepts">
          <div>
            {[0, 1].map((repeat) => (
              <span key={repeat}>
                E-COMMERCE <i>✦</i> REAL ESTATE <i>✦</i> HOSPITALITY <i>✦</i> HEALTHCARE <i>✦</i>{" "}
                SAAS <i>✦</i> CULTURE <i>✦</i>
              </span>
            ))}
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-head">
            <div>
              <span className="kicker">What we do</span>
              <h2>
                Ideas with heat.
                <br />
                Built with precision.
              </h2>
            </div>
            <p>
              We connect brand, experience and technology across digital platforms and customer
              touchpoints.
            </p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-icon">
                  <span />
                  <span />
                  <span />
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href="#contact" aria-label={`Learn more about ${service.title}`}>
                  <Arrow diagonal />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-head work-head">
            <div>
              <span className="kicker">Concept work</span>
              <h2>
                Concept
                <br />
                directions.
              </h2>
            </div>
            <a className="text-link" href="#contact">
              Discuss a project <Arrow diagonal />
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card ${index === 2 ? "project-wide" : ""}`}
                key={project.title}
              >
                <a href="#contact" className={`project-visual ${project.className}`}>
                  <span className="project-index">0{index + 1}</span>
                  <div className="project-object" aria-hidden="true">
                    <span>{project.mark}</span>
                    <i />
                    <i />
                    <i />
                  </div>
                  <span className="project-arrow">
                    <Arrow diagonal />
                  </span>
                </a>
                <div className="project-meta">
                  <h3>{project.title}</h3>
                  <p>{project.type}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="proof section-pad" id="about">
          <div className="proof-orb" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="proof-copy">
            <span className="kicker">Why Angaar</span>
            <h2>
              Strategy, design,
              <br />
              and technology.
            </h2>
            <p>
              Brand systems, digital experiences and product engineering, shaped around each
              project.
            </p>
            <a className="button button-light" href="#contact">
              Start a conversation <Arrow />
            </a>
          </div>
          <div className="stats">
            <div>
              <strong>01</strong>
              <span>Digital experiences</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Product engineering</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Brand systems</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Strategy & direction</span>
            </div>
          </div>
        </section>

        <section className="process section-pad">
          <div className="section-head">
            <div>
              <span className="kicker">How we work</span>
              <h2>
                From first spark
                <br />
                to full flame.
              </h2>
            </div>
          </div>
          <div className="process-list">
            {process.map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <div className="process-dot" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-note section-pad">
          <span className="kicker">Studio disciplines</span>
          <h2>
            Strategy, design
            <br />
            and technology.
          </h2>
          <div className="studio-note-caption">
            <span>Brand systems</span>
            <i />
            <span>Digital experiences</span>
            <i />
            <span>Product engineering</span>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-orbit" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="kicker">Have something in mind?</span>
          <h2>
            Let's discuss your
            <br />
            <em>next digital experience.</em>
          </h2>
          <a className="button button-dark" href="mailto:hello@angaarlabs.com">
            Start a project <Arrow diagonal />
          </a>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          <span>
            ANGAAR<small>LABS</small>
          </span>
        </a>
        <p>
          Strategy · Design · Technology.
          <br />
          Brand and digital experiences.
        </p>
        <div className="footer-links">
          <a href="#work">Instagram</a>
          <a href="#work">LinkedIn</a>
          <a href="#work">Behance</a>
        </div>
        <a className="back-top" href="#top">
          Back to top ↑
        </a>
        <div className="footer-bottom">
          <span>© 2026 Angaar Labs</span>
          <span>Made with fire & focus.</span>
        </div>
      </footer>
    </div>
  );
}
