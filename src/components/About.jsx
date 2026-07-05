import React from 'react'

const About = () => {
  const skills = ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'HTML & CSS', 'JavaScript']

  return (
    <div className="about-section" id="about">
      <div className="about-content">
        <h2>About Me</h2>
        <p>
          I am a detail-oriented developer who loves transforming ideas into reality through
          code. With a strong foundation in the MERN stack, I enjoy tackling complex challenges on
          the backend while ensuring a smooth, intuitive experience on the frontend. When I'm not
          coding, I'm always looking to learn new technologies and improve my problem-solving
          skills!
        </p>
        <h3>My Tech Stack</h3>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div key={index} className="skill">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About