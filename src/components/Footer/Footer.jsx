import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          J<span>M</span>
        </a>

        <p className="footer-text">
          Designed & Built by <span>Jannatul Millati</span>
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/Jannatulmillati"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:jannatulmillati17@gmail.com">
            Email
          </a>

          <a href="#home">Back to Top</a>
        </div>

        <div className="footer-line"></div>

        <p className="footer-copyright">
          © 2026 Jannatul Millati. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;