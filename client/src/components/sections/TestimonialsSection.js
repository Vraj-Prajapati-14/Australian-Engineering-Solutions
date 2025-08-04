import React, { useState, useEffect, useRef } from 'react';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa';
import { testimonialsAPI } from '../../utils/api';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const carouselRef = useRef(null);
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await testimonialsAPI.getAll();
        setTestimonials(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
        setError('Failed to load testimonials');
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && testimonials.length > 1) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, currentIndex, testimonials.length]);

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleMouseLeave = () => {
    if (isAutoPlaying && testimonials.length > 1) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
  };

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Fallback testimonials if API fails
  const fallbackTestimonials = [
    {
      _id: '1',
      name: 'Sarah Johnson',
      position: 'Engineering Manager',
      company: 'TechCorp Industries',
      content: 'Australian Engineering Solutions delivered exceptional results on our mechanical design project. Their attention to detail and innovative approach exceeded our expectations.',
      rating: 5,
      image: null
    },
    {
      _id: '2',
      name: 'Michael Chen',
      position: 'Project Director',
      company: 'Innovation Labs',
      content: 'The team at Australian Engineering Solutions demonstrated outstanding technical expertise and professionalism throughout our collaboration. Highly recommended!',
      rating: 5,
      image: null
    },
    {
      _id: '3',
      name: 'Emily Rodriguez',
      position: 'Operations Manager',
      company: 'Precision Manufacturing',
      content: 'Working with Australian Engineering Solutions was a game-changer for our manufacturing processes. Their solutions were both innovative and practical.',
      rating: 5,
      image: null
    },
    {
      _id: '4',
      name: 'David Thompson',
      position: 'CEO',
      company: 'Advanced Systems Ltd',
      content: 'The level of expertise and dedication shown by Australian Engineering Solutions is unmatched. They truly understand the challenges of modern engineering.',
      rating: 5,
      image: null
    }
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  if (loading) {
    return (
      <section className="testimonials-section section">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error && testimonials.length === 0) {
    return (
      <section className="testimonials-section section">
        <div className="container">
          <div className="error-message">
            <h3>Unable to Load Testimonials</h3>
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

  return (
    <section className="testimonials-section section" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Testimonials</div>
          <h2 className="section-title">
            What Our <span className="highlight">Clients Say</span>
          </h2>
          <p className="section-description">
            Hear from our satisfied clients about their experience working with our engineering team.
          </p>
        </div>

        <div className="testimonials-carousel" 
             ref={carouselRef}
             onMouseEnter={handleMouseEnter}
             onMouseLeave={handleMouseLeave}>
          
          <div className="carousel-container">
            {displayTestimonials.map((testimonial, index) => (
              <div 
                key={testimonial._id}
                className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
                style={{ transform: `translateX(${(index - currentIndex) * 100}%)` }}
              >
                <div className="testimonial-card card">
                  <div className="testimonial-content">
                    <FaQuoteLeft className="quote-icon" />
                    <p className="testimonial-text">{testimonial.content}</p>
                  </div>
                  
                  <div className="testimonial-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < testimonial.rating ? 'filled' : 'empty'}`} 
                      />
                    ))}
                  </div>
                  
                  <div className="testimonial-author">
                    <div className="author-info">
                      <h4 className="author-name">{testimonial.name}</h4>
                      <p className="author-position">{testimonial.position}</p>
                      <p className="author-company">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {displayTestimonials.length > 1 && (
            <>
              <button 
                className="carousel-nav carousel-prev" 
                onClick={prevSlide}
                aria-label="Previous testimonial"
              >
                <FaChevronLeft />
              </button>
              
              <button 
                className="carousel-nav carousel-next" 
                onClick={nextSlide}
                aria-label="Next testimonial"
              >
                <FaChevronRight />
              </button>
            </>
          )}

          {/* Auto-play Toggle */}
          {displayTestimonials.length > 1 && (
            <button 
              className="carousel-autoplay-toggle"
              onClick={toggleAutoPlay}
              aria-label={isAutoPlaying ? 'Pause auto-play' : 'Start auto-play'}
            >
              {isAutoPlaying ? <FaPause /> : <FaPlay />}
            </button>
          )}
        </div>

        {/* Dots Indicator */}
        {displayTestimonials.length > 1 && (
          <div className="carousel-dots">
            {displayTestimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="testimonials-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Expert Engineers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection; 