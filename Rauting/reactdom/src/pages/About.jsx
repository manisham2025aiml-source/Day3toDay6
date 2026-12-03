
function About() {
  return (
    <section className="page-section about-page">
      <div className="section-heading">
        <span className="tag">WHO WE ARE</span>
        <h1>We Believe Learning Changes Everything.</h1>
        <p>
          EduNova is a learning platform designed to make
          quality education accessible, enjoyable and practical.
        </p>
      </div>

      <div className="about-content">
        <div className="about-art">
          <div className="about-emoji">🌍</div>
          <h2>Knowledge Has No Limits.</h2>
          <p>Learn today. Lead tomorrow.</p>
        </div>

        <div className="about-details">
          <h2>Our Mission</h2>
          <p>
            To empower students with knowledge, technical
            skills and confidence to succeed in the digital world.
          </p>

          <h2>Our Vision</h2>
          <p>
            To create a world where everyone can access
            meaningful learning opportunities.
          </p>

          <div className="about-stats">
            <div>
              <h2>10K+</h2>
              <p>Happy Learners</p>
            </div>
            <div>
              <h2>50+</h2>
              <p>Learning Courses</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
