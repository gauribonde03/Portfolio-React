import React, { useState } from 'react'

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    if (isDarkMode) {
      document.body.classList.add('light')
    } else {
      document.body.classList.remove('light')
    }
  }

  return (
    <div className="nav-container">
      <nav className="navbar">
        <div className="brand">
          <h1>Gauri Bonde</h1>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button id="themeBtn" className="hire-button" onClick={toggleTheme}>
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button className="hire-button">Hire Me</button>
      </nav>
    </div>
  )
}

export default Navbar