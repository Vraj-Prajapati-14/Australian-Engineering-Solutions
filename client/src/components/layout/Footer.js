import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaLinkedin, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-icon">
                  <i className="fas fa-cogs"></i>
                </div>
                <div className="logo-text">
                  <h3>Australian Engineering Solutions</h3>
                  <p>Mechanical Engineering Excellence</p>
                </div>
              </div>
              <p className="company-description">
                Leading mechanical engineering services in Australia, specializing in design, 
                analysis, prototyping, and operational consulting for industries across the nation.
              </p>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/team">Our Team</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4>Our Services</h4>
              <ul className="footer-links">
                <li><Link to="/services?category=Mechanical Design & Engineering">Mechanical Design</Link></li>
                <li><Link to="/services?category=HVAC & Building Systems">HVAC Systems</Link></li>
                <li><Link to="/services?category=Simulation & Analysis">Simulation & Analysis</Link></li>
                <li><Link to="/services?category=Prototyping & Visualization">3D Prototyping</Link></li>
                <li><Link to="/services?category=Software & Training">CAD Training</Link></li>
                <li><Link to="/services?category=Operational Consulting">Process Improvement</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h4>Contact Information</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <FaPhone />
                  <div>
                    <span>Phone</span>
                    <a href="tel:+61412345678">+61 412 345 678</a>
                  </div>
                </div>
                <div className="contact-item">
                  <FaEnvelope />
                  <div>
                    <span>Email</span>
                    <a href="mailto:info@australianengineeringsolutions.com">
                      info@australianengineeringsolutions.com
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <div>
                    <span>Address</span>
                    <p>123 Engineering Street<br />Melbourne, VIC 3000<br />Australia</p>
                  </div>
                </div>
                <div className="contact-item">
                  <FaClock />
                  <div>
                    <span>Business Hours</span>
                    <p>Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Australian Engineering Solutions. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/sitemap">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 