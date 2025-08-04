import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaArrowRight, FaCogs, FaChartLine, FaCube, FaRocket, FaLightbulb, FaCog, FaTools, FaIndustry } from 'react-icons/fa';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      {/* Animated Background */}
      <div className="hero-bg">
        <div className="hero-bg-pattern"></div>
        <div className="hero-bg-grid"></div>
      </div>
      
      <div className="hero-content">
        {/* Left Content */}
        <div className="hero-text">
          <div className="hero-badge">
            <FaCogs />
            <span>Leading Mechanical Engineering in Australia</span>
          </div>
          
          <h1 className="hero-title">
            Engineering
            <span className="highlight"> Solutions</span> for 
            <span className="highlight"> Tomorrow's</span> Challenges
          </h1>
          
          <p className="hero-description">
            Australian Engineering Solutions delivers cutting-edge mechanical design, 
            analysis, and consulting services. From concept to completion, we bring 
            your engineering visions to life with precision and innovation.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <FaChartLine />
              <span>Advanced FEA Analysis</span>
            </div>
            <div className="feature-item">
              <FaCube />
              <span>3D Prototyping</span>
            </div>
            <div className="feature-item">
              <FaCogs />
              <span>Expert Consultation</span>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Get Free Consultation
              <FaArrowRight />
            </Link>
            <Link to="/portfolio" className="btn btn-outline">
              View Our Projects
            </Link>
            <button className="btn btn-outline">
              <FaPlay />
              <span>Watch Video</span>
            </button>
          </div>
        </div>
        
        {/* Right Visual Section */}
        <div className="hero-visual">
          <div className="hero-illustration">
            {/* Central Engineering Hub */}
            <div className="central-hub">
              <FaRocket className="hub-icon" />
            </div>
            
            {/* Orbiting Elements */}
            <div className="orbiting-element">
              <FaCog />
            </div>
            <div className="orbiting-element">
              <FaTools />
            </div>
            <div className="orbiting-element">
              <FaIndustry />
            </div>
            <div className="orbiting-element">
              <FaLightbulb />
            </div>
            
            {/* Floating Tech Cards */}
            <div className="tech-card">
              <div className="tech-card-content">
                <h4>Mechanical Design</h4>
                <p>Advanced CAD Solutions</p>
              </div>
            </div>
            <div className="tech-card">
              <div className="tech-card-content">
                <h4>FEA Analysis</h4>
                <p>Structural Optimization</p>
              </div>
            </div>
            <div className="tech-card">
              <div className="tech-card-content">
                <h4>3D Prototyping</h4>
                <p>Rapid Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="hero-stats">
        <div className="stat-item">
          <span className="stat-number">500+</span>
          <div className="stat-label">Projects Completed</div>
        </div>
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <div className="stat-label">Expert Engineers</div>
        </div>
        <div className="stat-item">
          <span className="stat-number">15+</span>
          <div className="stat-label">Years Experience</div>
        </div>
        <div className="stat-item">
          <span className="stat-number">98%</span>
          <div className="stat-label">Client Satisfaction</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 