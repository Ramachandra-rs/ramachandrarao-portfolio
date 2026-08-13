function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-title">
        <p>MY WORK</p>
        <h2>Featured Project</h2>
      </div>

      <div className="project-card">
        <div className="project-header">
          <div>
            <p className="project-number">01</p>
            <h3>Medicare Hospital Management System</h3>
          </div>

          <span className="project-type">FULL-STACK APPLICATION</span>
        </div>

        <p className="project-description">
          A full-stack hospital management application designed to
          manage patients, doctors, departments and appointments through
          structured digital workflows.
        </p>

        <div className="project-stats">
          <div>
            <strong>4+</strong>
            <span>Core Modules</span>
          </div>

          <div>
            <strong>15+</strong>
            <span>REST APIs</span>
          </div>

          <div>
            <strong>100+</strong>
            <span>Patient Records</span>
          </div>

          <div>
            <strong>4+</strong>
            <span>Relational Entities</span>
          </div>
        </div>

        <div className="project-tech">
          <span>React</span>
          <span>Spring Boot</span>
          <span>MySQL</span>
          <span>REST APIs</span>
          <span>Spring Data JPA</span>
          <span>Hibernate</span>
        </div>

        <div className="project-details">
          <div>
            <h4>Key Features</h4>

            <ul>
              <li>Patient management with complete CRUD operations</li>
              <li>Doctor and department management</li>
              <li>Appointment management workflows</li>
              <li>Role-based application workflows</li>
              <li>CORS configuration</li>
              <li>Environment-based database credentials</li>
            </ul>
          </div>

          <div>
            <h4>Architecture</h4>

            <p>
              React/Vite frontend connected with Spring Boot REST APIs,
              Spring Data JPA and Hibernate for structured MySQL database
              operations.
            </p>
          </div>
        </div>
      </div>
      <div className="project-links">
  <a
  href="https://github.com/Ramachandra-rs/MEDICARE-HOSPITAL-MANAGEMENT"
  target="_blank"
  rel="noopener noreferrer"
>
  GitHub Repository
</a>

  <a
    href="#contact"
  >
    Contact Me
  </a>
</div>
    </section>
  );
}

export default Projects;