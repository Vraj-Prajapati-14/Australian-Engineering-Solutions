import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaUsers, FaLightbulb, FaShieldAlt } from 'react-icons/fa';
import './AboutSection.css';

const AboutSection = () => {
  const features = [
    {
      icon: FaUsers,
      title: 'Expert Team',
      description: 'Experienced engineers with deep industry knowledge'
    },
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'Cutting-edge solutions and creative problem-solving'
    },
    {
      icon: FaShieldAlt,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control processes'
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-badge">About Us</div>
            <h2 className="section-title">
              Leading <span className="highlight">Mechanical Engineering</span> Excellence
            </h2>
            <p className="section-description">
              Australian Engineering Solutions is a premier mechanical engineering firm dedicated to 
              delivering innovative, high-quality solutions for complex engineering challenges. With 
              over 15 years of experience, we've established ourselves as a trusted partner for 
              businesses across Australia and beyond.
            </p>
            
            <div className="features-grid">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">
                      <IconComponent />
                    </div>
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="about-cta">
              <Link to="/about" className="btn btn-primary">
                Learn More About Us
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="about-visual">
            <div className="visual-container">
              <div className="main-image">
                <div className="image-placeholder">
                  <div className="placeholder-content">
                    <FaUsers className="placeholder-icon" />
                    <span>Engineering Excellence</span>
                  </div>
                </div>
              </div>
              <div className="floating-card card-1">
                <div className="card-icon">
                  <FaCheckCircle />
                </div>
                <div className="card-content">
                  <h4>250+</h4>
                  <p>Projects Completed</p>
                </div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">
                  <FaUsers />
                </div>
                <div className="card-content">
                  <h4>15+</h4>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection; 