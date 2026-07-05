// filepath: c:\Users\user\OneDrive\Desktop\ITR\Portfolio-react\src\components\Contact.jsx
import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { id, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Add your form submission logic here
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="contact-section" id="contact">
      <h2>Contact</h2>

      <div className="contact-container">
        <form onSubmit={handleSubmit}>
          <div className="label-border">
            <div className="label-grp">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your Name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="label-grp">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="label-grp">
              <label htmlFor="phone">Phone No</label>
              <input
                type="tel"
                id="phone"
                placeholder="Enter your Phone No"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="label-grp">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="Project/Freelancer Work"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="label-grp">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <div>
              <button className="submit-button" type="submit">Submit</button>
            </div>
          </div>
        </form>
        <div className="contact-info">
          <h3>Let's work together</h3>
          <p>Address: Amravati, Maharashtra, India</p>
          <p>Email: gauribonde033@gmail.com</p>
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

export default Contact