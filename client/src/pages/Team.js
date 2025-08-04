import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaEnvelope, FaUser, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { teamAPI } from '../utils/api';
import './Team.css';

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const response = await teamAPI.getAll();
      setTeam(response.data);
    } catch (error) {
      console.error('Error fetching team:', error);
      setTeam([]);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (member) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  if (loading) {
    return (
      <div className="team-page">
        <div className="team-hero">
          <div className="container">
            <div className="hero-content">
              <h1>Our Team</h1>
              <p>Meet our expert engineers and professionals</p>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading team members...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="team-page">
      {/* Hero Section */}
      <div className="team-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Team</h1>
            <p>Meet our expert engineers and professionals who are passionate about delivering exceptional engineering solutions</p>
          </div>
        </div>
      </div>

      {/* Team Grid */}
      <div className="team-content">
        <div className="container">
          {team.length === 0 ? (
            <div className="no-team">
              <h3>No team members found</h3>
              <p>Our team information will be available soon.</p>
            </div>
          ) : (
            <>
              <div className="team-intro">
                <h2>Expert Engineers & Professionals</h2>
                <p>
                  Our diverse team brings together years of experience in mechanical engineering, 
                  with expertise spanning from design and analysis to project management and innovation.
                </p>
              </div>

              <div className="team-grid">
                {team.map(member => (
                  <div key={member._id} className="team-card" data-aos="fade-up">
                    <div className="member-image">
                      {member.image ? (
                        <img src={member.image} alt={member.name} />
                      ) : (
                        <div className="image-placeholder">
                          <FaUser />
                        </div>
                      )}
                      {member.isFeatured && (
                        <div className="featured-badge">Featured</div>
                      )}
                    </div>
                    <div className="member-info">
                      <h3 className="member-name">{member.name}</h3>
                      <p className="member-position">{member.position}</p>
                      <p className="member-department">{member.department}</p>
                      
                      {member.bio && (
                        <p className="member-bio">
                          {member.bio.length > 100 
                            ? `${member.bio.substring(0, 100)}...` 
                            : member.bio
                          }
                        </p>
                      )}

                      <div className="member-details">
                        {member.experience && (
                          <div className="detail-item">
                            <FaBriefcase />
                            <span>{member.experience} years experience</span>
                          </div>
                        )}
                        {member.education && (
                          <div className="detail-item">
                            <FaGraduationCap />
                            <span>{member.education}</span>
                          </div>
                        )}
                      </div>

                      <div className="member-actions">
                        <button 
                          className="btn btn-primary"
                          onClick={() => openModal(member)}
                        >
                          View Profile
                        </button>
                      </div>

                      <div className="member-social">
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                            <FaLinkedin />
                          </a>
                        )}
                        {member.twitter && (
                          <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                            <FaTwitter />
                          </a>
                        )}
                        {member.email && (
                          <a href={`mailto:${member.email}`} className="social-link">
                            <FaEnvelope />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Section */}
              <div className="team-cta">
                <h2>Join Our Team</h2>
                <p>
                  We're always looking for talented engineers and professionals to join our team. 
                  If you're passionate about mechanical engineering and innovation, we'd love to hear from you.
                </p>
                <Link to="/contact" className="btn btn-primary">
                  Get In Touch
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Team Member Modal */}
      {selectedMember && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-body">
              <div className="modal-image">
                {selectedMember.image ? (
                  <img src={selectedMember.image} alt={selectedMember.name} />
                ) : (
                  <div className="image-placeholder">
                    <FaUser />
                  </div>
                )}
              </div>
              <div className="modal-info">
                <h2>{selectedMember.name}</h2>
                <p className="modal-position">{selectedMember.position}</p>
                <p className="modal-department">{selectedMember.department}</p>
                
                {selectedMember.bio && (
                  <div className="modal-bio">
                    <h3>About</h3>
                    <p>{selectedMember.bio}</p>
                  </div>
                )}

                <div className="modal-details">
                  {selectedMember.experience && (
                    <div className="detail-item">
                      <FaBriefcase />
                      <span><strong>Experience:</strong> {selectedMember.experience} years</span>
                    </div>
                  )}
                  {selectedMember.education && (
                    <div className="detail-item">
                      <FaGraduationCap />
                      <span><strong>Education:</strong> {selectedMember.education}</span>
                    </div>
                  )}
                  {selectedMember.specializations && selectedMember.specializations.length > 0 && (
                    <div className="detail-item">
                      <FaUser />
                      <span><strong>Specializations:</strong> {selectedMember.specializations.join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="modal-social">
                  {selectedMember.linkedin && (
                    <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                      <FaLinkedin />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {selectedMember.twitter && (
                    <a href={selectedMember.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                      <FaTwitter />
                      <span>Twitter</span>
                    </a>
                  )}
                  {selectedMember.email && (
                    <a href={`mailto:${selectedMember.email}`} className="social-link">
                      <FaEnvelope />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team; 