import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCog, FaSnowflake, FaChartLine, FaCube, FaLaptopCode, FaIndustry, FaArrowRight } from 'react-icons/fa';
import { servicesAPI } from '../../utils/api';
import './ServicesSection.css';

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getAll();
        setServices(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching services:', err);
        setError('Failed to load services');
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Group services by category
  const groupServicesByCategory = (services) => {
    const grouped = {};
    services.forEach(service => {
      if (!grouped[service.category]) {
        grouped[service.category] = [];
      }
      grouped[service.category].push(service);
    });
    return grouped;
  };

  // Get icon based on category
  const getCategoryIcon = (category) => {
    const iconMap = {
      'Mechanical Design & Engineering': FaCog,
      'HVAC & Building Systems': FaSnowflake,
      'Simulation & Analysis': FaChartLine,
      'Prototyping & Visualization': FaCube,
      'Software & Training': FaLaptopCode,
      'Operational Consulting': FaIndustry,
      'default': FaCog
    };
    return iconMap[category] || iconMap.default;
  };

  // Get color based on category
  const getCategoryColor = (category) => {
    const colorMap = {
      'Mechanical Design & Engineering': '#1e40af',
      'HVAC & Building Systems': '#0891b2',
      'Simulation & Analysis': '#dc2626',
      'Prototyping & Visualization': '#7c3aed',
      'Software & Training': '#059669',
      'Operational Consulting': '#d97706',
      'default': '#667eea'
    };
    return colorMap[category] || colorMap.default;
  };

  if (loading) {
    return (
      <section className="services-section section">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading services...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="services-section section">
        <div className="container">
          <div className="error-message">
            <h3>Unable to Load Services</h3>
            <p>{error}</p>
            <button 
              className="btn btn-primary" 
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  const groupedServices = groupServicesByCategory(services);

  return (
    <section className="services-section section" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Our Services</div>
          <h2 className="section-title">
            Comprehensive <span className="highlight">Engineering Solutions</span>
          </h2>
          <p className="section-description">
            We provide cutting-edge mechanical engineering services tailored to your specific needs, 
            from initial design concepts to final implementation.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-500">No services available at the moment.</p>
          </div>
        ) : (
          <div className="services-grid">
            {Object.entries(groupedServices).map(([category, categoryServices], index) => {
              const IconComponent = getCategoryIcon(category);
              const categoryColor = getCategoryColor(category);
              
              return (
                <div 
                  key={index} 
                  className="service-category-card card"
                  style={{ '--category-color': categoryColor }}
                >
                  <div className="service-icon">
                    <IconComponent />
                  </div>
                  <h3 className="service-title">{category}</h3>
                  <p className="service-description">
                    {categoryServices[0]?.description || `Professional ${category.toLowerCase()} services`}
                  </p>
                  <ul className="service-list">
                    {categoryServices.slice(0, 4).map((service, serviceIndex) => (
                      <li key={serviceIndex} className="service-item">
                        <span className="service-bullet"></span>
                        {service.title}
                      </li>
                    ))}
                    {categoryServices.length > 4 && (
                      <li className="service-item">
                        <span className="service-bullet"></span>
                        +{categoryServices.length - 4} more services
                      </li>
                    )}
                  </ul>
                  <Link to="/services" className="service-link">
                    Learn More
                    <FaArrowRight className="arrow-icon" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        <div className="services-cta">
          <div className="cta-content">
            <h3>Ready to Start Your Project?</h3>
            <p>Let's discuss how we can help bring your engineering vision to life.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Get Free Consultation
              </Link>
              <Link to="/portfolio" className="btn btn-outline">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection; 