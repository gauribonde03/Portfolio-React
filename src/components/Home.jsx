// filepath: c:\Users\user\OneDrive\Desktop\ITR\Portfolio-react\src\components\Home.jsx
import React from 'react'

const Home = () => {
  return (
    <div className="home-section" id="home">
      <div className="leftSide">
        <div className="content">
          <h2>Hi It's Me,</h2>
          <h1>I'm Gauri Bonde</h1>
          <h3>MERN Stack Developer</h3>
        </div>
        <p>
          "Hi there! I am a junior MERN Stack Developer focused on building full-stack
          applications with MongoDB, Express, React, and Node.js. Passionate about writing clean
          code and solving logical puzzles, I am currently looking for an opportunity to jumpstart my
          career and bring fresh perspectives to exciting projects."
        </p>
        <a href="#about"><button className="aboutMe">About Me</button></a>
      </div>

      <div className="rightSide">
        <div className="border">
          <div className="my-img">
            <img className="profile-pic" src="./gauri.jpg.jpeg" alt="pfp" />
          </div>

          <div className="icon-section">
            <img src="https://cdn-icons-png.flaticon.com/128/1384/1384014.png" alt="LinkedIn" />
            <img src="https://cdn-icons-png.flaticon.com/128/2111/2111432.png" alt="GitHub" />
            <img src="https://cdn-icons-png.flaticon.com/128/1384/1384031.png" alt="Instagram" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home