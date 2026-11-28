import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <h2 className="experience-title">
          My <span>Experience</span>
        </h2>

        <p className="experience-subtitle">
          My practical learning and project experience
        </p>

        <div className="experience-card">
          <div className="experience-top">
            <span className="experience-tag">Personal Project</span>
            <span className="experience-date">Project Experience</span>
          </div>

          <h3>Movie Ticket Booking System</h3>

          <h4>Frontend Developer</h4>

          <p className="experience-description">
            Developed a movie ticket booking website frontend with a focus
            on clean UI and interactive user experience.
          </p>

          <h5>Key Contributions</h5>

          <ul>
            <li>Designed movie listing and booking interfaces.</li>
            <li>Created login and registration UI.</li>
            <li>Built an interactive seat selection interface.</li>
            <li>Designed admin dashboard and payment page UI.</li>
          </ul>

          <div className="experience-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;