import React from "react";
import "./About.css";
function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-heading">
          <p>GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
          <div className="about-line"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>
              I'm <span>Jannatul Millati</span>
            </h3>
            <h4>Frontend Developer</h4>
            <p>
              I am a Computer Science and Engineering student
              passionate about creating beautiful, modern and
              user-friendly websites.
            </p>
            <p>
              I enjoy learning new technologies, improving my
              coding skills and transforming creative ideas into
              meaningful digital experiences.
            </p>
            <p>
              My goal is to become a skilled developer and build
              innovative web experiences that make a difference.
            </p>
          </div>
          <div className="about-cards">
            <div className="about-card">
              <div className="about-icon">🎓</div>
              <h3>Education</h3>
              <p>B.Sc in Computer Science and Engineering</p>
              <span>Metropolitan University</span>
            </div>
            <div className="about-card">
              <div className="about-icon">💻</div>
              <h3>My Passion</h3>
              <p>Frontend Development</p>
              <span>Creative Web Design</span>
            </div>
            <div className="about-card">
              <div className="about-icon">🚀</div>
              <h3>My Goal</h3>
              <p>Continuous Learning</p>
              <span>Building Modern Websites</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;