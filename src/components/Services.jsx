import React from 'react'

const Services = () => {
  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive, clean, and interactive user interfaces using React.js, HTML, and CSS.'
    },
    {
      title: 'Backend Development',
      description: 'Creating strong server-side logic and smooth APIs using Node.js and Express.js.'
    },
    {
      title: 'Database Management',
      description: 'Designing secure and fast data storage solutions using MongoDB.'
    }
  ]

  return (
    <div className="services-section" id="services">
      <h2>My Services</h2>
      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services