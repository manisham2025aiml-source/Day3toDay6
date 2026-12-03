
const courses = [
  {
    icon: "💻",
    title: "Web Development",
    description: "Learn HTML, CSS, JavaScript and React."
  },
  {
    icon: "🤖",
    title: "Artificial Intelligence",
    description: "Explore AI and machine learning."
  },
  {
    icon: "📊",
    title: "Data Science",
    description: "Learn Python and data analysis."
  },
  {
    icon: "🎨",
    title: "UI UX Design",
    description: "Create beautiful website designs."
  }
];

function Course() {
  return (
    <section className="courses section" id="courses">
      <div className="section-heading">
        <span className="tag">OUR COURSES</span>
        <h2>Explore Our Courses</h2>
        <p>Choose your favourite course and start learning!</p>
      </div>

      <div className="course-grid">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <div className="course-icon purple">
              {course.icon}
            </div>

            <h3>{course.title}</h3>
            <p>{course.description}</p>

            <a href="#contact">Learn More →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
