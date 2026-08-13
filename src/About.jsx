function About() {
  return (
    <section className="about" id="about">
      <div className="section-title">
        <p>ABOUT ME</p>
        <h2>Who I Am</h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <p>
            I am a Computer Science Engineering graduate with strong
            knowledge of application development, backend engineering,
            REST API integration and software engineering workflows.
          </p>

          <p>
            I have hands-on experience with Java, Python, SQL, Spring Boot,
            React and MySQL, along with knowledge of CI/CD practices,
            version control, deployment support and application lifecycle
            management.
          </p>

          <p>
            I enjoy solving technical problems, building reliable
            applications and continuously improving my software
            development skills.
          </p>
        </div>

        <div className="about-info">
          <div>
            <span>Education</span>
            <strong>B.Tech CSE</strong>
          </div>

          <div>
            <span>University</span>
            <strong>K L University</strong>
          </div>

          <div>
            <span>Focus</span>
            <strong>Software Development</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;