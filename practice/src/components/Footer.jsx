
function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>✦ Learnova</h2>

          <p>
            Empowering minds through knowledge,
            creativity and innovation.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#courses">Courses</a>
        </div>

        <div>
          <h3>Our Courses</h3>
          <p>Web Development</p>
          <p>Artificial Intelligence</p>
          <p>Data Science</p>
          <p>UI / UX Design</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>hello@learnova.com</p>
          <p>+91 98765 43210</p>

          <div className="social-links">
            <a href="https://instagram.com">Instagram</a>
            <a href="https://linkedin.com">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Learnova. All Rights Reserved.</p>
        <p>Made with ❤️ for learners</p>
      </div>

    </footer>
  );
}

export default Footer;
