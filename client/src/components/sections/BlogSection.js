import React from 'react';
import { Link } from 'react-router-dom';
import './BlogSection.css';

const BlogSection = () => {
  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Latest News</div>
          <h2 className="section-title">
            Industry <span className="highlight">Insights</span>
          </h2>
          <p className="section-description">
            Stay updated with the latest engineering trends and insights.
          </p>
        </div>
        <div className="blog-cta">
          <Link to="/blog" className="btn btn-primary">
            Read Our Blog
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection; 