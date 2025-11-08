import React from 'react'
import ContactForm from './ContactForm'
export default function ContactSection(){
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <h2>Contact Us</h2>
          <p>Have questions or want to collaborate? Send us a message and we'll get back to you shortly.</p>
          <ul>
            <li><strong>Email:</strong> hello@ezlab.in</li>
            <li><strong>Phone:</strong> +91 98765 43210</li>
          </ul>
          <img src="/src/assets/contact-image.svg" alt="contact" className="contact-side-img" />
        </div>
        <div className="contact-form-wrap reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
