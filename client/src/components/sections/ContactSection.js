import React from 'react';
import { Link } from 'react-router-dom';
import './ContactSection.css';

const ContactSection = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Get In Touch</div>
          <h2 className="section-title">
            Ready to <span className="highlight">Start Your Project</span>?
          </h2>
          <p className="section-description">
            Let's discuss how we can help bring your engineering vision to life.
          </p>
        </div>
        <div className="contact-cta">
          <Link to="/contact" className="btn btn-primary">
            Contact Us Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactSection; 