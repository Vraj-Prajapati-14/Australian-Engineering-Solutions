import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { servicesAPI } from '../../utils/api';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [services, setServices] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getAll();
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
    fetchServices();
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileDropdown = () => {
    setIsMobileDropdownOpen(!isMobileDropdownOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        {/* Logo */}
        <Link to="/" className="logo">
          <div className="logo-text">Australian Engineering Solutions</div>
          <div className="logo-subtitle">Mechanical Excellence</div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
                About
              </Link>
            </li>
            <li className="nav-item dropdown-container">
              <button 
                className={`dropdown-toggle ${isDropdownOpen ? 'active' : ''}`}
                onClick={toggleDropdown}
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                Services
                <FaChevronDown className="dropdown-icon" />
              </button>
              <ul className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
                <li>
                  <Link to="/services" className="dropdown-link" onClick={closeMenu}>
                    All Services
                  </Link>
                </li>
                {services.map(service => (
                  <li key={service._id}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="dropdown-link"
                      onClick={closeMenu}
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/portfolio" className={`nav-link ${isActive('/portfolio') ? 'active' : ''}`}>
                Portfolio
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/team" className={`nav-link ${isActive('/team') ? 'active' : ''}`}>
                Team
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/blog" className={`nav-link ${isActive('/blog') ? 'active' : ''}`}>
                Blog
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Header CTA */}
        <div className="header-cta">
          <Link to="/contact" className="btn btn-primary">
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={toggleMenu} 
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className={`nav-mobile ${isMenuOpen ? 'show' : ''}`}>
        <ul className="mobile-nav-list">
          <li className="mobile-nav-item">
            <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link to="/about" className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`} onClick={closeMenu}>
              About
            </Link>
          </li>
          <li className="mobile-nav-item">
            <button 
              className={`mobile-nav-link ${isMobileDropdownOpen ? 'active' : ''}`}
              onClick={toggleMobileDropdown}
            >
              Services
              <FaChevronDown className="dropdown-icon" />
            </button>
            <ul className={`mobile-dropdown-menu ${isMobileDropdownOpen ? 'show' : ''}`}>
              <li>
                <Link to="/services" className="mobile-dropdown-link" onClick={closeMenu}>
                  All Services
                </Link>
              </li>
              {services.map(service => (
                <li key={service._id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="mobile-dropdown-link"
                    onClick={closeMenu}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="mobile-nav-item">
            <Link to="/portfolio" className={`mobile-nav-link ${isActive('/portfolio') ? 'active' : ''}`} onClick={closeMenu}>
              Portfolio
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link to="/team" className={`mobile-nav-link ${isActive('/team') ? 'active' : ''}`} onClick={closeMenu}>
              Team
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link to="/blog" className={`mobile-nav-link ${isActive('/blog') ? 'active' : ''}`} onClick={closeMenu}>
              Blog
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link to="/contact" className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header; 