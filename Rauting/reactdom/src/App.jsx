import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Contact from './pages/Contact';
import About from './pages/About';
import Login from './pages/Login';
import './App.css';

function App(){
  return(
    <div>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Courses" element={<Courses />} />
        <Route path="/About" element={<About/>} />
         <Route path="/Contact" element={<Contact/>} />
          <Route path="/Login" element={<Login/>} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}
export default App;






    
  






