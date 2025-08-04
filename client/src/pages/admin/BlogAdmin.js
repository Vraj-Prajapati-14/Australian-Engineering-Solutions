import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { blogAPI, uploadAPI, categoriesAPI } from '../../utils/api';
import { validateAndFormatFormData, formatErrorMessage } from '../../utils/formValidation';
import toast from 'react-hot-toast';
import './BlogAdmin.css';

const BlogAdmin = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    author: '',
    image: '',
    featured: false,
    isPublished: false,
    slug: '',
    tags: '',
    metaTitle: '',
    metaDescription: ''
  });

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getAll();
      setPosts(response.data);
    } catch (error) {
      toast.error('Failed to fetch blog posts');
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getByType('blog');
      setCategories(response.data.map(cat => cat.name));
    } catch (error) {
      toast.error('Failed to fetch categories');
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use the validation utility
    const validation = validateAndFormatFormData(formData, 'blog');
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    try {
      const submitData = {
        ...validation.data,
        isFeatured: formData.featured,
        isPublished: formData.isPublished
      };
      
      if (editingPost) {
        await blogAPI.update(editingPost._id, submitData);
        toast.success('Blog post updated successfully');
      } else {
        await blogAPI.create(submitData);
        toast.success('Blog post created successfully');
      }
      setShowForm(false);
      setEditingPost(null);
      resetForm();
      fetchPosts();
    } catch (error) {
      const message = formatErrorMessage(error);
      toast.error(message);
      console.error('Error saving blog post:', error);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title || '',
      content: post.content || '',
      excerpt: post.excerpt || '',
      category: post.category || '',
      author: post.author || '',
      image: post.image || '',
      featured: post.isFeatured || false,
      isPublished: post.isPublished || false,
      slug: post.slug || '',
      tags: post.tags ? post.tags.join(', ') : '',
      metaTitle: post.metaTitle || post.title || '',
      metaDescription: post.metaDescription || post.excerpt || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        await blogAPI.delete(id);
        toast.success('Blog post deleted successfully');
        fetchPosts();
      } catch (error) {
        toast.error('Failed to delete blog post');
        console.error('Error deleting blog post:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      category: '',
      author: '',
      image: '',
      featured: false,
      isPublished: false,
      slug: '',
      tags: '',
      metaTitle: '',
      metaDescription: ''
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    const formDataObj = new FormData();
    formDataObj.append('image', file);
    try {
      const response = await uploadAPI.uploadImage(formDataObj);
      setFormData({ ...formData, image: response.data.url });
    } catch (error) {
      setUploadError('Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="blog-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading blog posts...</p>
      </div>
    );
  }

  return (
    <div className="blog-admin">
      <div className="blog-admin-header">
        <div className="blog-admin-title">
          <h1>Blog Management</h1>
          <p>Manage your engineering blog posts and articles</p>
        </div>
        <button 
          className="btn btn-primary add-post-btn"
          onClick={() => {
            setShowForm(true);
            setEditingPost(null);
            resetForm();
          }}
        >
          <FaPlus />
          Add New Post
        </button>
      </div>

      {/* Search and Filter */}
      <div className="blog-admin-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-box">
            <FaFilter />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Blog Posts List */}
      <div className="blog-list">
        {filteredPosts.length === 0 ? (
          <div className="no-posts">
            <p>No blog posts found</p>
          </div>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map(post => (
              <div key={post._id} className="blog-card">
                <div className="blog-card-header">
                  <div className="post-image">
                    {post.image ? (
                      <img src={post.image} alt={post.title} />
                    ) : (
                      <div className="image-placeholder">
                        <span>No Image</span>
                      </div>
                    )}
                  </div>
                  <div className="post-actions">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                    >
                      <FaEye />
                    </button>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(post)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(post._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <div className="blog-card-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-meta">
                    <span className="post-category">{post.category}</span>
                    <span className="post-author">By {post.author}</span>
                    {post.isPublished ? (
                      <span className="published-badge">Published</span>
                    ) : (
                      <span className="draft-badge">Draft</span>
                    )}
                    {post.isFeatured && <span className="featured-badge">Featured</span>}
                  </div>
                  <div className="post-date">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Blog Post Form */}
      {showForm && (
        <div className="blog-form-overlay">
          <div className="blog-form-modal">
            <div className="blog-form-header">
              <h2>{editingPost ? 'Edit Blog Post' : 'Add New Blog Post'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingPost(null);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="blog-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Post Title *</label>
                  <input
                    type="text"
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="author">Author *</label>
                  <input
                    type="text"
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({...formData, author: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="slug">Slug</label>
                  <input
                    type="text"
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value})}
                    placeholder="post-title"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="excerpt">Excerpt *</label>
                <textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                  rows="3"
                  required
                  placeholder="Brief summary of the blog post..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="content">Content *</label>
                <textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows="10"
                  required
                  placeholder="Write your blog post content here..."
                />
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label htmlFor="image">Featured Image</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                />
                {uploading && <div className="uploading-text">Uploading...</div>}
                {uploadError && <div className="error-text">{uploadError}</div>}
                {formData.image && (
                  <div className="image-preview">
                    <img src={formData.image} alt="Preview" style={{ maxWidth: '120px', marginTop: '8px', borderRadius: '8px' }} />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="tags">Tags</label>
                <input
                  type="text"
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  placeholder="tag1, tag2, tag3"
                />
              </div>

              <div className="form-group">
                <label htmlFor="metaTitle">Meta Title</label>
                <input
                  type="text"
                  id="metaTitle"
                  value={formData.metaTitle}
                  onChange={(e) => setFormData({...formData, metaTitle: e.target.value})}
                  placeholder="Optional: Meta Title"
                />
              </div>

              <div className="form-group">
                <label htmlFor="metaDescription">Meta Description</label>
                <textarea
                  id="metaDescription"
                  value={formData.metaDescription}
                  onChange={(e) => setFormData({...formData, metaDescription: e.target.value})}
                  rows="2"
                  placeholder="Optional: Meta Description (max 160 characters)"
                />
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  />
                  Featured Post
                </label>
                <label style={{marginLeft: '2rem'}}>
                  <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData({...formData, isPublished: e.target.checked})}
                  />
                  Published
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingPost(null);
                  resetForm();
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPost ? 'Update Post' : 'Create Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogAdmin; 