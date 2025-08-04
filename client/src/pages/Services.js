import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    servicesAPI.getAll()
      .then(res => setServices(res.data))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="services-page"><div className="container"><div className="loading-spinner"></div></div></div>;

  // Group services by dynamic category
  const servicesByCategory = Object.entries(
    services.reduce((acc, service) => {
      if (!acc[service.category]) acc[service.category] = [];
      acc[service.category].push(service);
      return acc;
    }, {})
  ).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="services-page">
      <div className="container">
        <section className="services-hero">
          <h1 className="services-title">Our Engineering Services</h1>
          <p className="services-subtitle">Delivering innovative, reliable, and efficient mechanical engineering solutions for every industry need.</p>
        </section>
        {servicesByCategory.length === 0 ? (
          <div className="no-services">No services found.</div>
        ) : (
          <div className="services-categories-list">
            {servicesByCategory.map(([category, catServices]) => (
              <section className="services-category-block" key={category}>
                <h2 className="services-category-title">{category}</h2>
                <div className="services-grid">
                  {catServices.map(service => (
                    <div className="service-card" key={service._id}>
                      <div className="service-card-image">
                        {service.image ? (
                          <img src={service.image} alt={service.title} />
                        ) : (
                          <div className="image-placeholder">No Image</div>
                        )}
                      </div>
                      <div className="service-card-content">
                        <h3 className="service-card-title">{service.title}</h3>
                        <p className="service-card-desc">{service.description}</p>
                        <Link to={`/services/${service.slug}`} className="btn btn-outline service-details-btn">
                          Learn More
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services; 