import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUsers, FaLightbulb, FaShieldAlt, FaAward, FaGlobe, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { teamAPI, projectsAPI, servicesAPI } from '../utils/api';
import './About.css';

const About = () => {
  const [teamCount, setTeamCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [teamResponse, projectResponse, servicesResponse] = await Promise.all([
        teamAPI.getAll(),
        projectsAPI.getAll(),
        servicesAPI.getAll()
      ]);
      
      setTeamCount(teamResponse.data.length);
      setProjectCount(projectResponse.data.length);
      setServices(servicesResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setTeamCount(0);
      setProjectCount(0);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const values = [
    {
      icon: FaUsers,
      title: 'Team Excellence',
      description: 'We believe in the power of collaboration and diverse expertise.'
    },
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'Constantly pushing boundaries to deliver cutting-edge solutions.'
    },
    {
      icon: FaShieldAlt,
      title: 'Quality',
      description: 'Uncompromising commitment to excellence in every project.'
    },
    {
      icon: FaAward,
      title: 'Integrity',
      description: 'Building trust through transparent and ethical practices.'
    }
  ];

  const milestones = [
    {
      year: '2009',
      title: 'Company Founded',
      description: 'Started with a vision to revolutionize mechanical engineering'
    },
    {
      year: '2015',
      title: '100 Projects',
      description: 'Reached our first major milestone of 100 completed projects'
    },
    {
      year: '2020',
      title: 'Industry Recognition',
      description: 'Received multiple industry awards for excellence'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanding services across Australia and international markets'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1>About Australian Engineering Solutions</h1>
            <p>
              Leading the way in mechanical engineering innovation with over 15 years of 
              experience delivering exceptional solutions for complex challenges.
            </p>
            <div className="hero-stats">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="stat-item"
              >
                <div className="stat-number">{loading ? '...' : teamCount}+</div>
                <div className="stat-label">Expert Engineers</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="stat-item"
              >
                <div className="stat-number">{loading ? '...' : projectCount}+</div>
                <div className="stat-label">Projects Completed</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="stat-item"
              >
                <div className="stat-number">15+</div>
                <div className="stat-label">Years Experience</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mission-text"
            >
              <h2>Our Mission</h2>
              <p>
                To provide innovative, high-quality mechanical engineering solutions that 
                exceed client expectations while contributing to sustainable development 
                and technological advancement.
              </p>
              <div className="mission-features">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="feature-item"
                >
                  <FaCheckCircle />
                  <span>Innovation-driven approach</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="feature-item"
                >
                  <FaCheckCircle />
                  <span>Sustainable engineering practices</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="feature-item"
                >
                  <FaCheckCircle />
                  <span>Client-focused solutions</span>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mission-visual"
            >
              <div className="visual-placeholder">
                <FaGlobe className="placeholder-icon" />
                <span>Global Engineering Excellence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </motion.div>
          <div className="values-grid">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="value-card"
                >
                  <div className="value-icon">
                    <IconComponent />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Our Services</h2>
            <p>Comprehensive mechanical engineering solutions for every challenge</p>
          </motion.div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="service-item"
              >
                <div className="service-icon">
                  <FaCheckCircle />
                </div>
                <span>{service.title}</span>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="services-cta"
          >
            <Link to="/services" className="btn btn-primary">
              Explore Our Services <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Our Journey</h2>
            <p>Key milestones in our company's history</p>
          </motion.div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="timeline-item"
              >
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Ready to Work With Us?</h2>
            <p>
              Let our expert team help you bring your mechanical engineering vision to life. 
              Get in touch today for a free consultation and quote.
            </p>
            <div className="cta-buttons">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/contact" className="btn btn-primary">
                  Get Free Quote
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/portfolio" className="btn btn-outline">
                  View Our Work
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About; 