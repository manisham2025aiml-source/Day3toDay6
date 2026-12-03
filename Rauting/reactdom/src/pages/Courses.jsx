
import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      icon: "💻",
      title: "Web Development",
      desc: "Learn HTML, CSS, JavaScript and React.",
      level: "Beginner",
      color: "purple"
    },
    {
      icon: "🤖",
      title: "Artificial Intelligence",
      desc: "Explore AI, machine learning and automation.",
      level: "Intermediate",
      color: "blue"
    },
    {
      icon: "📊",
      title: "Data Science",
      desc: "Understand data analysis and visualization.",
      level: "Advanced",
      color: "orange"
    },
    {
      icon: "🎨",
      title: "UI / UX Design",
      desc: "Create beautiful and user-friendly designs.",
      level: "Beginner",
      color: "pink"
    },
    {
      icon: "🐍",
      title: "Python Programming",
      desc: "Master Python through practical projects.",
      level: "Beginner",
      color: "green"
    },
    {
      icon: "🔐",
      title: "Cyber Security",
      desc: "Learn digital security and ethical hacking.",
      level: "Intermediate",
      color: "dark"
    }
  ];

  return (
    <section className="page-section">
      <div className="section-heading">
        <span className="tag">OUR LEARNING LIBRARY</span>
        <h1>Explore Our Courses</h1>
        <p>Choose your path. Build your skills. Shape your future.</p>
      </div>

      <div className="course-grid">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <div className={`course-icon ${course.color}`}>
              {course.icon}
            </div>

            <span className="level">{course.level}</span>
            <h2>{course.title}</h2>
            <p>{course.desc}</p>

            <Link to="/contact" className="course-link">
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
