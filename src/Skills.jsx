function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-title">
        <p>MY SKILLS</p>
        <h2>Technical Expertise</h2>
      </div>

      <div className="skills-grid">

        <div className="skill-card">
          <h3>Programming Languages</h3>
          <div className="skill-list">
            <span>Java</span>
            <span>Python</span>
            <span>C</span>
            <span>SQL</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Application Development</h3>
          <div className="skill-list">
            <span>Spring Boot</span>
            <span>JSP</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>DevOps & Automation</h3>
          <div className="skill-list">
            <span>CI/CD</span>
            <span>Linux</span>
            <span>Cloud Computing</span>
            <span>Automation</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Tools & Databases</h3>
          <div className="skill-list">
            <span>MySQL</span>
            <span>REST APIs</span>
            <span>Spring Tool Suite</span>
            <span>Visual Studio</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Software Engineering</h3>
          <div className="skill-list">
            <span>Backend Development</span>
            <span>API Integration</span>
            <span>Debugging</span>
            <span>Integration Testing</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;