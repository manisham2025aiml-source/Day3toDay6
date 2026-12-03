import { NavLink }  from "react-router-dom";
function Navbar(){
  return(
  <nav>
  <NavLink to="/">Home</NavLink>
   <NavLink to="/Courses">Courses</NavLink>
    <NavLink to="/About">About</NavLink>
    <NavLink to="/Contact">Contact</NavLink>
    <NavLink to="/Login">Login</NavLink>

  </nav>
  )
}
export default Navbar;