import React from 'react';
import { Link } from 'react-router-dom';
import './PortfolioSection.css';

const PortfolioSection = () => {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Our Portfolio</div>
          <h2 className="section-title">
            Featured <span className="highlight">Projects</span>
          </h2>
          <p className="section-description">
            Explore our latest engineering projects and innovative solutions.
          </p>
        </div>
        <div className="portfolio-cta">
          <Link to="/portfolio" className="btn btn-primary">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection; 