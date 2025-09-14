import React, { useState } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  // toggle function
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme"); // apply class on body
  };

  return (
    <div className="container nav_bar">
      <div className="left nav_items">Sanjeev</div>

      <div className="right">
        <a href="#home" className="nav_items">Home</a>
        <a href="#experience" className="nav_items">Experience</a>
        <a href="#skills" className="nav_items">Skills</a>
        <a href="#projects" className="nav_items">Projects</a>
        <a href="#certificate" className="nav_items">Certificates</a>
        <a href="#contact" className="nav_items">Contact</a>

        {/* Dark Mode Button */}
        <a className="dark_btn" onClick={toggleDarkMode}>
          {darkMode ? "🌞" : "🌙"}
        </a>
      </div>
    </div>
  );
};

export default Navbar;
