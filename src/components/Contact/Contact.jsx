import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:jannatulmillati17@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h2 className="contact-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-subtitle">
          Feel free to get in touch with me.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Connect</h3>

            <div className="contact-item">
              <h4>Email</h4>
              <a href="mailto:jannatulmillati17@gmail.com">
                jannatulmillati17@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <h4>Phone</h4>
              <a href="tel:01319627626">
                01319627626
              </a>
            </div>

            <div className="contact-item">
              <h4>Location</h4>
              <p>Sylhet, Bangladesh</p>
            </div>

            <div className="contact-item">
              <h4>GitHub</h4>
              <a
                href="https://github.com/Jannatulmillati"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Jannatulmillati
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;