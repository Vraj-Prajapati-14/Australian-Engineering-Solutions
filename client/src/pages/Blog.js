import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaUser, FaArrowRight, FaSearch, FaFilter } from 'react-icons/fa';
import { blogAPI, categoriesAPI } from '../utils/api';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    fetchBlogData();
  }, []);

  const fetchBlogData = async () => {
    try {
      setLoading(true);
      const [postsResponse, categoriesResponse] = await Promise.all([
        blogAPI.getPublished(),
        categoriesAPI.getByType('blog')
      ]);
      
      setPosts(postsResponse.data);
      setCategories(categoriesResponse.data.map(cat => cat.name));
    } catch (error) {
      console.error('Error fetching blog data:', error);
      setPosts([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter posts based on search and category
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="blog-page">
        <div className="blog-hero">
          <div className="container">
            <div className="hero-content">
              <h1>Our Blog</h1>
              <p>Latest insights and updates from the engineering world</p>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading blog posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <div className="blog-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Blog</h1>
            <p>Latest insights and updates from the engineering world</p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="blog-filters">
        <div className="container">
          <div className="filters-wrapper">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="category-filter">
              <FaFilter className="filter-icon" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="blog-content">
        <div className="container">
          {currentPosts.length === 0 ? (
            <div className="no-posts">
              <h3>No blog posts found</h3>
              <p>Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <>
              <div className="blog-grid">
                {currentPosts.map(post => (
                  <article key={post._id} className="blog-card" data-aos="fade-up">
                    <div className="blog-card-image">
                      {post.image ? (
                        <img src={post.image} alt={post.title} />
                      ) : (
                        <div className="image-placeholder">
                          <span>No Image</span>
                        </div>
                      )}
                      {post.isFeatured && (
                        <div className="featured-badge">Featured</div>
                      )}
                    </div>
                    <div className="blog-card-content">
                      <div className="blog-meta">
                        <span className="blog-category">{post.category}</span>
                        <span className="blog-date">
                          <FaCalendar /> {formatDate(post.createdAt)}
                        </span>
                      </div>
                      <h3 className="blog-title">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <div className="blog-author">
                        <FaUser />
                        <span>By {post.author}</span>
                      </div>
                      <Link to={`/blog/${post.slug}`} className="read-more">
                        Read More <FaArrowRight />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  
                  <div className="page-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        className={`page-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog; 