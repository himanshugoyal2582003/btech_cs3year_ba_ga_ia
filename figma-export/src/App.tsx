import { useEffect, useState } from "react";

const services = [
  {
    number: "01",
    title: "Digital experiences",
    copy: "High-converting websites with a sharp point of view and a seamless path from curiosity to action.",
    tags: ["Strategy", "UX/UI", "Motion"],
  },
  {
    number: "02",
    title: "Product engineering",
    copy: "Fast, resilient products and platforms built to solve the hard parts—and scale when you do.",
    tags: ["React", "Commerce", "CMS"],
  },
  {
    number: "03",
    title: "Brand systems",
    copy: "Distinct identities, visual languages and digital toolkits that make every interaction feel unmistakably you.",
    tags: ["Identity", "Art direction", "Systems"],
  },
];

const projects = [
  {
    title: "Aether Habitat",
    type: "Real estate · Digital flagship",
    className: "project-aether",
    mark: "A",
  },
  {
    title: "Kōhī Culture",
    type: "Hospitality · Commerce",
    className: "project-kohi",
    mark: "K",
  },
  {
    title: "Nova Health",
    type: "Healthcare · Product",
    className: "project-nova",
    mark: "N",
  },
];

const process = [
  ["01", "Ignite", "We uncover the ambition, audience and opportunity."],
  ["02", "Shape", "We turn strategy into a distinctive creative system."],
  ["03", "Build", "We engineer every interaction with care and velocity."],
  ["04", "Launch", "We release, learn and keep the momentum alive."],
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
        {["Work", "Services", "Studio", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
            {item}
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
              <span /> Independent creative studio · India / Worldwide
            </div>
            <h1>
              <span>We build</span>
              <span>
                digital <em>fire.</em>
              </span>
            </h1>
            <p>Strategy, design and technology for brands ready to burn brighter than the rest.</p>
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

        <section className="ticker" aria-label="Industries we serve">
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
              We work at the intersection of brand, experience and technology—creating work that
              moves people and business forward.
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
              <span className="kicker">Selected work</span>
              <h2>
                Built to be
                <br />
                remembered.
              </h2>
            </div>
            <a className="text-link" href="#all-work">
              View all projects <Arrow diagonal />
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
              Small team.
              <br />
              Serious <em>impact.</em>
            </h2>
            <p>
              No layers of account management. No diluted thinking. Just senior talent, obsessing
              over the details that turn good ideas into exceptional experiences.
            </p>
            <a className="button button-light" href="#contact">
              Meet the studio <Arrow />
            </a>
          </div>
          <div className="stats">
            <div>
              <strong>
                24<sup>+</sup>
              </strong>
              <span>Projects shipped</span>
            </div>
            <div>
              <strong>08</strong>
              <span>Industries explored</span>
            </div>
            <div>
              <strong>
                4.9<sup>/5</sup>
              </strong>
              <span>Partner rating</span>
            </div>
            <div>
              <strong>11</strong>
              <span>Awards & features</span>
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

        <section className="testimonial section-pad">
          <div className="quote-mark">“</div>
          <blockquote>
            Angaar didn't just make us look better. They changed how people <em>feel</em> about our
            brand.
          </blockquote>
          <div className="quote-by">
            <span>Sample partner testimonial</span>
            <i />
            <span>Founder, Growth Company</span>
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
            Let's make it
            <br />
            <em>impossible to ignore.</em>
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
          Independent creative studio.
          <br />
          India · Working worldwide.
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
