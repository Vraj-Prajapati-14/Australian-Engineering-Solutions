import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { servicesAPI, projectsAPI } from '../utils/api';
import { FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);

  useEffect(() => {
    setLoading(true);
    servicesAPI.getBySlug(slug)
      .then(res => {
        setService(res.data);
        // Fetch related projects after service is loaded
        return projectsAPI.getAll();
      })
      .then(res => {
        if (res.data && res.data.length > 0 && service) {
          setRelatedProjects(res.data.filter(p => p.category === service.category));
        }
      })
      .catch(() => setError('Service not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  // Fetch related projects when service changes
  useEffect(() => {
    if (service) {
      projectsAPI.getAll()
        .then(res => {
          if (res.data && res.data.length > 0) {
            setRelatedProjects(res.data.filter(p => p.category === service.category));
          }
        });
    }
  }, [service]);

  if (loading) return (
    <div className="service-detail-page"><div className="container"><div className="loading-spinner"></div></div></div>
  );
  if (error || !service) return (
    <div className="service-detail-page"><div className="container"><h2>Service Not Found</h2><Link to="/services" className="btn btn-primary"><FaArrowLeft /> Back to Services</Link></div></div>
  );

  return (
    <div className="service-detail-page">
      <div className="container">
        {/* Hero Section */}
        <div className="service-hero-simple">
          {service.image && <img src={service.image} alt={service.title} className="service-hero-img" />}
          <div className="service-hero-content">
            <h1 className="service-hero-title">{service.title}</h1>
            <div className="service-hero-category">{service.category}</div>
            <p className="service-hero-desc">{service.description}</p>
          </div>
        </div>

        {/* Overview */}
        <div className="service-section">
          <h2 className="service-section-title">Overview</h2>
          <div className="service-section-desc" dangerouslySetInnerHTML={{ __html: service.detailedDescription }} />
        </div>

        {/* Key Features */}
        {service.features && service.features.length > 0 && (
          <div className="service-section">
            <h3 className="service-section-title">Key Features</h3>
            <ul className="service-list">
              {service.features.map((feature, idx) => (
                <li key={idx}><FaCheckCircle className="service-list-icon" /> {feature}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Benefits */}
        {service.benefits && service.benefits.length > 0 && (
          <div className="service-section">
            <h3 className="service-section-title">Benefits</h3>
            <ul className="service-list">
              {service.benefits.map((benefit, idx) => (
                <li key={idx}><FaCheckCircle className="service-list-icon" /> {benefit}</li>
              ))}
            </ul>
          </div>
        )}

        {relatedProjects.length > 0 && (
          <section className="service-projects-section">
            <h2>Projects Completed for this Service</h2>
            <div className="service-projects-grid">
              {relatedProjects.map(project => (
                <div className="service-project-card" key={project.slug}>
                  <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={10}
                    slidesPerView={1}
                    className="service-project-carousel"
                  >
                    {project.images && project.images.map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <img src={img} alt={project.title} className="service-project-img" />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  <div className="service-project-info">
                    <h3>{project.title}</h3>
                    <div className="service-project-meta">
                      <span>{project.client}</span> | <span>{project.location}</span> | <span>{project.duration}</span>
                    </div>
                    <p>{project.description}</p>
                    <Link to={`/portfolio/${project.slug}`} className="btn btn-outline">View Details</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="service-detail-footer">
          <Link to="/contact" className="btn btn-primary" style={{marginRight: 16}}>Get a Quote</Link>
          <Link to="/services" className="btn btn-outline"><FaArrowLeft /> Back to All Services</Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail; 