
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">✦ LEARN WITHOUT LIMITS</span>

          <h1>
            Build Your Future
            <br />
            With <span>Smart Learning.</span>
          </h1>

          <p>
            Discover new skills, explore exciting courses
            and transform your dreams into reality.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses →
            </Link>
            <Link to="/about" className="secondary-btn">
              Discover More
            </Link>
          </div>

          <div className="stats">
            <div>
              <h2>10K+</h2>
              <p>Students</p>
            </div>
            <div>
              <h2>50+</h2>
              <p>Courses</p>
            </div>
            <div>
              <h2>25+</h2>
              <p>Mentors</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card">🎓 Learn Something New</div>
          <div className="hero-circle">
            <span>📚</span>
            <h2>Dream.</h2>
            <h2>Learn.</h2>
            <h2>Achieve.</h2>
          </div>
          <div className="floating-card bottom-card">
            ⭐ Your Journey Starts Here
          </div>
        </div>
      </section>

      <section className="welcome">
        <span className="tag">WELCOME TO EDUNOVA</span>
        <h2>Education That Moves You Forward.</h2>
        <p>
          Learn at your own pace with expert-designed
          courses and practical learning experiences.
        </p>
        <Link to="/courses" className="primary-btn">
          Start Learning →
        </Link>
      </section>
    </div>
  );
}

export default Home;
