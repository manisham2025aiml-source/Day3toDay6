
function About() {
  return (
    <section className="about section" id="about">

      <div className="about-left">

        <span className="tag">ABOUT LEARNOVA</span>

        <h2>
          Learning Today,
          <span> Leading Tomorrow.</span>
        </h2>

        <p>
          Learnova is a creative online learning platform
          that helps students discover their talents and
          develop the skills needed for tomorrow.
        </p>

        <p>
          Our mission is to make education simple,
          interactive and enjoyable for everyone.
        </p>

        <a href="#courses" className="primary-btn">
          Discover More →
        </a>

      </div>

      <div className="about-right">

        <div className="about-box">
          <span>🎓</span>
          <h3>Expert Learning</h3>
          <p>Learn with easy and practical lessons.</p>
        </div>

        <div className="about-box">
          <span>🌟</span>
          <h3>Quality Education</h3>
          <p>Build strong knowledge and confidence.</p>
        </div>

        <div className="about-box">
          <span>🚀</span>
          <h3>Career Growth</h3>
          <p>Develop skills for future opportunities.</p>
        </div>

        <div className="about-box">
          <span>🤝</span>
          <h3>Community</h3>
          <p>Connect and grow with other learners.</p>
        </div>

      </div>

    </section>
  );
}

export default About;
