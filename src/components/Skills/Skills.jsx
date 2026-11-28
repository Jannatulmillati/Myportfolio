import "./Skills.css";

const skills = [
  { name: "HTML", level: "90%", percentage: 90 },
  { name: "CSS", level: "85%", percentage: 85 },
  { name: "JavaScript", level: "70%", percentage: 70 },
  { name: "React", level: "65%", percentage: 65 },
  { name: "Responsive Design", level: "80%", percentage: 80 },
  { name: "Git & GitHub", level: "60%", percentage: 60 },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <span>MY EXPERTISE</span>
          <h2>
            My <strong>Skills</strong>
          </h2>
          <p>
            Technologies and tools I use to bring creative ideas
            to life and build modern web experiences.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-card-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}</span>
              </div>

              <div className="skill-progress">
                <div
                  className="skill-progress-fill"
                  style={{ width: skill.percentage + "%" }}
                ></div>
              </div>

              <div className="skill-card-bottom">
                <span>PROFICIENCY</span>
                <span>{skill.percentage}%</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;