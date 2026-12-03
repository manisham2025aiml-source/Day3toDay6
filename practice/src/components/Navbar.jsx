
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">✦ Learnova</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#courses" className="nav-btn">
        Get Started →
      </a>
    </nav>
  );
}

export default Navbar;
