import React, { useState, useEffect, useRef } from 'react';
import { FaUsers, FaProjectDiagram, FaAward, FaClock } from 'react-icons/fa';
import './StatsSection.css';

const StatsSection = () => {
  const [counts, setCounts] = useState({
    projects: 0,
    clients: 0,
    experience: 0,
    awards: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      icon: FaProjectDiagram,
      number: 250,
      label: 'Projects Completed',
      suffix: '+',
      color: '#1e40af'
    },
    {
      icon: FaUsers,
      number: 150,
      label: 'Happy Clients',
      suffix: '+',
      color: '#0891b2'
    },
    {
      icon: FaClock,
      number: 15,
      label: 'Years Experience',
      suffix: '+',
      color: '#dc2626'
    },
    {
      icon: FaAward,
      number: 25,
      label: 'Industry Awards',
      suffix: '',
      color: '#7c3aed'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      stats.forEach((stat, index) => {
        const targetNumber = stat.number;
        let currentNumber = 0;
        const increment = targetNumber / steps;

        const timer = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
          }

          setCounts(prev => ({
            ...prev,
            [Object.keys(prev)[index]]: Math.floor(currentNumber)
          }));
        }, stepDuration);

        return () => clearInterval(timer);
      });
    }
  }, [isVisible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const countKey = Object.keys(counts)[index];
            return (
              <div 
                key={index} 
                className="stat-card"
                style={{ '--stat-color': stat.color }}
              >
                <div className="stat-icon">
                  <IconComponent />
                </div>
                <div className="stat-number">
                  {counts[countKey]}
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection; 