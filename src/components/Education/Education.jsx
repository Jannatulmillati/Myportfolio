import "./Education.css";

const educationData = [
  {
    year: "2024 - Present",
    degree: "Bachelor of Science (B.Sc.)",
    subject: "Computer Science and Engineering",
    institution: "Metropolitan University, Sylhet",
    result: "",
  },
  {
    year: "2021",
    degree: "Higher Secondary Certificate (HSC)",
    subject: "Higher Secondary Education",
    institution: "Sylhet Government Women's College, Sylhet",
    result: "GPA: 5.00",
  },
  {
    year: "2019",
    degree: "Secondary School Certificate (SSC)",
    subject: "Secondary Education",
    institution: "Jalalabad Cantonment Board High School, Sylhet",
    result: "GPA: 5.00",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">
        <h2 className="education-title">
          My <span>Education</span>
        </h2>

        <p className="education-subtitle">
          My academic journey and qualifications
        </p>

        <div className="education-list">
          {educationData.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-year">{item.year}</div>
              <h3>{item.degree}</h3>
              <h4>{item.subject}</h4>
              <p>{item.institution}</p>

              {item.result && (
                <div className="education-result">
                  {item.result}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;