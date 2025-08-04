import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendar, FaUser, FaArrowLeft, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { blogAPI } from '../utils/api';
import './BlogDetail.css';

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlogPost = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await blogAPI.getBySlug(slug);
      setPost(response.data);
    } catch (error) {
      console.error('Error fetching blog post:', error);
      setError('Blog post not found');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchBlogPost();
  }, [fetchBlogPost]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const sharePost = (platform) => {
    const url = window.location.href;
    const title = post?.title || 'Check out this blog post';
    
    let shareUrl = '';
    switch (platform) {
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  if (loading) {
    return (
      <div className="blog-detail-page">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading blog post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="blog-detail-page">
        <div className="container">
          <div className="error-content">
            <h1>Blog Post Not Found</h1>
            <p>The blog post you're looking for doesn't exist or has been removed.</p>
            <Link to="/blog" className="btn btn-primary">
              <FaArrowLeft /> Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-page">
      {/* Hero Section */}
      <div className="blog-hero">
        <div className="container">
          <div className="hero-content">
            <div className="breadcrumb">
              <Link to="/blog" className="breadcrumb-link">
                <FaArrowLeft /> Back to Blog
              </Link>
            </div>
            
            <div className="post-meta">
              <span className="post-category">{post.category}</span>
              <span className="post-date">
                <FaCalendar /> {formatDate(post.createdAt)}
              </span>
              <span className="post-author">
                <FaUser /> By {post.author}
              </span>
            </div>

            <h1 className="post-title">{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>

            {post.image && (
              <div className="post-image">
                <img src={post.image} alt={post.title} />
              </div>
            )}

            <div className="post-actions">
              <div className="share-buttons">
                <span>Share:</span>
                <button onClick={() => sharePost('linkedin')} className="share-btn linkedin">
                  <FaLinkedin />
                </button>
                <button onClick={() => sharePost('twitter')} className="share-btn twitter">
                  <FaTwitter />
                </button>
                <button onClick={() => sharePost('facebook')} className="share-btn facebook">
                  <FaFacebook />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="blog-content">
        <div className="container">
          <div className="content-wrapper">
            <article className="post-content">
              <div className="content-text" dangerouslySetInnerHTML={{ __html: post.content }} />
              
              {post.tags && post.tags.length > 0 && (
                <div className="post-tags">
                  <h3>Tags:</h3>
                  <div className="tags-list">
                    {post.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Sidebar */}
            <aside className="post-sidebar">
              <div className="sidebar-widget">
                <h3>About the Author</h3>
                <div className="author-info">
                  <div className="author-avatar">
                    <FaUser />
                  </div>
                  <div className="author-details">
                    <h4>{post.author}</h4>
                    <p>Mechanical Engineering Expert</p>
                  </div>
                </div>
              </div>

              <div className="sidebar-widget">
                <h3>Category</h3>
                <div className="category-info">
                  <span className="category-badge">{post.category}</span>
                </div>
              </div>

              <div className="sidebar-widget">
                <h3>Published</h3>
                <p className="publish-date">{formatDate(post.createdAt)}</p>
              </div>

              {post.views !== undefined && (
                <div className="sidebar-widget">
                  <h3>Views</h3>
                  <p className="view-count">{post.views} views</p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* Related Posts Section */}
      <div className="related-posts">
        <div className="container">
          <h2>Related Posts</h2>
          <p>You might also be interested in these articles</p>
          <div className="related-cta">
            <Link to="/blog" className="btn btn-primary">
              View All Posts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail; 