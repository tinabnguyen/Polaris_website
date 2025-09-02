import React from 'react';
import './styles/Contact.css'; // Optional if you're styling separately

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h1 className="contact-title">contact</h1>
        <h3 className="contact-subtitle">We'd love to hear from you! Please fill out the form below to get in touch with us.</h3>
        <form
          action="https://formspree.io/f/xgvllggw" // ← replace with your actual Formspree endpoint
          method="POST"
          className="contact-form"
        >
          <label htmlFor="name">Name</label>
          <input type="text" name="name" id="name" required />

          <label htmlFor="email">Email</label>
          <input type="email" name="_replyto" id="email" required />

          <label htmlFor="message">Message</label>
          <textarea name="message" id="message" rows="5" required />

          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
}
