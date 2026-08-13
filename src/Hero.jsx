function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="intro">HELLO, I'M</p>

        <h1>Ramachandrarao Rachakonda</h1>

        <h2>Software Developer</h2>

        <p className="description">
          Computer Science Engineering graduate focused on backend
          development, application development, REST APIs and
          software engineering workflows.
        </p>

        <div className="hero-buttons">
          <a href="#projects">
            View Projects
          </a>

          <a
            href="/Resume_Ramachandrarao.pdf"
            download="Ramachandrarao-Resume.pdf"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/Ramachandra-rs"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/ramachandrarao"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;