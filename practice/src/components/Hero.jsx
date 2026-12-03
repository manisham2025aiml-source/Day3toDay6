
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="tag">
          ✨ LEARN. GROW. SUCCEED.
        </span>

        <h1>
          Unlock Your
          <br />
          <span>Creative Future</span>
        </h1>

        <p>
          Discover new skills, explore exciting courses
          and transform your dreams into reality.
          Your learning journey starts here!
        </p>

        <div className="hero-buttons">
          <a href="#courses" className="primary-btn">
            Explore Courses →
          </a>

          <a href="#about" className="secondary-btn">
            Know More
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h2>10K+</h2>
            <p>Students</p>
          </div>

          <div>
            <h2>25+</h2>
            <p>Courses</p>
          </div>

          <div>
            <h2>95%</h2>
            <p>Success</p>
          </div>
        </div>

      </div>

      <div className="hero-visual">
        <div className="hero-circle">
          <span>📚</span>
        </div>

        <div className="floating-card card-one">
          💡 Think Creative
        </div>

        <div className="floating-card card-two">
          🚀 Learn & Grow
        </div>

        <div className="floating-card card-three">
          🎯 Achieve Goals
        </div>
      </div>

    </section>
  );
}

export default Hero;
