
import Box from "./Box";

function Boxes() {
  return (
    <div className="container">

      <Box
        icon="💻"
        title="Web Development"
        description="Build amazing websites using HTML, CSS and React."
        button="Explore"
        color="purple"
      />

      <Box
        icon="🤖"
        title="Artificial Intelligence"
        description="Discover the future with AI and machine learning."
        button="Discover"
        color="orange"
      />

      <Box
        icon="📊"
        title="Data Science"
        description="Turn data into meaningful insights with Python."
        button="Get Started"
        color="blue"
      />

    </div>
  );
}

export default Boxes;
