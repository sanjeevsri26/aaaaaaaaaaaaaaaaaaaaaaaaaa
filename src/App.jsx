
import  './components/Main.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Certificates from './components/Certificate';

function App() {
   useEffect(() =>{
    Aos.init()
   }, [])
  


  return (
    <>
      <Navbar />
      <Sidebar />
      <Home />
      <Experience />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />

   
    </>
  )
}

export default App;
