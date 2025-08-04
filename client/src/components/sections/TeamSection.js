import React from 'react';
import { Link } from 'react-router-dom';
import './TeamSection.css';

const TeamSection = () => {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Our Team</div>
          <h2 className="section-title">
            Meet Our <span className="highlight">Experts</span>
          </h2>
          <p className="section-description">
            Our team of experienced engineers and professionals.
          </p>
        </div>
        <div className="team-cta">
          <Link to="/team" className="btn btn-primary">
            Meet Our Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TeamSection; 