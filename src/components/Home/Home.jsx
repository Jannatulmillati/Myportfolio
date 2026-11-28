import React, { useState, useEffect } from "react";
import "./Home.css";
import profile from "../../assets/profile.jpeg";
function Home() {
  const [active, setActive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const profession = "Frontend Developer";
  useEffect(() => {
    let index = 0;
    const typing = setInterval(() => {
      setTypedText(profession.slice(0, index + 1));
      index++;
      if (index >= profession.length) {
        clearInterval(typing);
      }  
    }, 120);
    return () => clearInterval(typing);
  }, []);
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 25;
    const rotateX = (0.5 - (y / rect.height)) * 25;
    setTilt({ x: rotateX, y: rotateY });
  };
  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
  };
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="hello">HELLO, I'M</p>
        <h1>
          Jannatul <span>Millati</span>
        </h1>
        <h2 className="typing-text">
          {typedText}  
          <span className="typing-cursor"></span>
        </h2>
        <p className="home-description">
          I love creating beautiful, modern and responsive websites.
          I am passionate about learning new technologies and building
          creative digital experiences.
        </p>
        <div className="home-buttons">
          <a href="#contact" className="btn-primary">
            Contact Me
          </a>
          <a href="#about" className="btn-secondary">
            Explore More
          </a>
        </div>
      </div>
      <div
        className={`home-image ${active ? "active" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        <div className="image-glow"></div>
        <img
          src={profile}
          alt="Jannatul Millati"
          onClick={() => setActive(!active)}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          }}
        />
      </div>
    </section>
  );
}
export default Home;