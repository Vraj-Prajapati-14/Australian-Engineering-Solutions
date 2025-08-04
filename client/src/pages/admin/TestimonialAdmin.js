import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaStar } from 'react-icons/fa';
import { testimonialsAPI, uploadAPI } from '../../utils/api';
import axios from 'axios';
import toast from 'react-hot-toast';
import './TestimonialAdmin.css';

const TestimonialAdmin = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [ratings, setRatings] = useState([5,4,3,2,1]);

  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    position: '',
    content: '',
    rating: 5,
    project: '',
    image: '',
    isActive: true,
    isFeatured: false,
    order: 0
  });

  useEffect(() => {
    fetchTestimonials();
    fetchRatings();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await testimonialsAPI.getAll();
      setTestimonials(response.data);
    } catch (error) {
      toast.error('Failed to fetch testimonials');
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRatings = async () => {
    try {
      const response = await axios.get('/api/testimonials/ratings');
      setRatings(response.data);
    } catch (error) {
      toast.error('Failed to fetch ratings');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTestimonial) {
        await testimonialsAPI.update(editingTestimonial._id, formData);
        toast.success('Testimonial updated successfully');
      } else {
        await testimonialsAPI.create(formData);
        toast.success('Testimonial added successfully');
      }
      setShowForm(false);
      setEditingTestimonial(null);
      resetForm();
      fetchTestimonials();
    } catch (error) {
      toast.error(editingTestimonial ? 'Failed to update testimonial' : 'Failed to add testimonial');
      console.error('Error saving testimonial:', error);
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      clientName: testimonial.clientName,
      company: testimonial.company,
      position: testimonial.position,
      content: testimonial.content,
      rating: testimonial.rating,
      project: testimonial.project,
      image: testimonial.image,
      isActive: testimonial.isActive,
      isFeatured: testimonial.isFeatured,
      order: testimonial.order
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await testimonialsAPI.delete(id);
        toast.success('Testimonial deleted successfully');
        fetchTestimonials();
      } catch (error) {
        toast.error('Failed to delete testimonial');
        console.error('Error deleting testimonial:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      clientName: '',
      company: '',
      position: '',
      content: '',
      rating: 5,
      project: '',
      image: '',
      isActive: true,
      isFeatured: false,
      order: 0
    });
    setUploadError('');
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

  const filteredTestimonials = testimonials.filter(testimonial => {
    return (
      (testimonial.clientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (testimonial.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (testimonial.content || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar 
        key={index} 
        className={index < rating ? 'star filled' : 'star'} 
      />
    ));
  };

  if (loading) {
    return (
      <div className="testimonial-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading testimonials...</p>
      </div>
    );
  }

  return (
    <div className="testimonial-admin">
      <div className="testimonial-admin-header">
        <div className="testimonial-admin-title">
          <h1>Testimonials Management</h1>
          <p>Manage client testimonials and reviews</p>
        </div>
        <button 
          className="btn btn-primary add-testimonial-btn"
          onClick={() => {
            setShowForm(true);
            setEditingTestimonial(null);
            resetForm();
          }}
        >
          <FaPlus />
          Add Testimonial
        </button>
      </div>

      {/* Search */}
      <div className="testimonial-admin-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search testimonials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Testimonials List */}
      <div className="testimonials-list">
        {filteredTestimonials.length === 0 ? (
          <div className="no-testimonials">
            <p>No testimonials found</p>
          </div>
        ) : (
          <div className="testimonials-grid">
            {filteredTestimonials.map(testimonial => (
              <div key={testimonial._id} className="testimonial-card">
                <div className="testimonial-card-header">
                  <div className="client-info">
                    <div className="client-avatar">
                      {testimonial.image ? (
                        <img src={testimonial.image} alt={testimonial.name} />
                      ) : (
                        <div className="avatar-placeholder">
                          {testimonial.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="client-details">
                      <h3>{testimonial.name}</h3>
                      <p className="client-position">{testimonial.position}</p>
                      <p className="client-company">{testimonial.company}</p>
                    </div>
                  </div>
                  <div className="testimonial-actions">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(testimonial)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(testimonial._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <div className="testimonial-card-content">
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="testimonial-content">{testimonial.content}</p>
                  {testimonial.featured && <span className="featured-badge">Featured</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Testimonial Form */}
      {showForm && (
        <div className="testimonial-form-overlay">
          <div className="testimonial-form-modal">
            <div className="testimonial-form-header">
              <h2>{editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingTestimonial(null);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="testimonial-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="clientName">Client Name *</label>
                  <input
                    type="text"
                    id="clientName"
                    value={formData.clientName}
                    onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="position">Position *</label>
                  <input
                    type="text"
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    required
                    placeholder="e.g., CEO, Manager"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company *</label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="project">Project *</label>
                  <input
                    type="text"
                    id="project"
                    value={formData.project}
                    onChange={(e) => setFormData({...formData, project: e.target.value})}
                    required
                    placeholder="Project name or ID"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="content">Testimonial Content *</label>
                <textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows="4"
                  required
                  placeholder="Write the client's testimonial here..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="rating">Rating *</label>
                  <select
                    id="rating"
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                    required
                  >
                    {ratings.map(r => (
                      <option key={r} value={r}>{r} Stars - {r === 5 ? 'Excellent' : r === 4 ? 'Very Good' : r === 3 ? 'Good' : r === 2 ? 'Fair' : 'Poor'}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="image">Client Image</label>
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
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="order">Display Order</label>
                  <input
                    type="number"
                    id="order"
                    value={formData.order}
                    onChange={(e) => setFormData({...formData, order: parseInt(e.target.value) || 0})}
                    min="0"
                    placeholder="0"
                  />
                </div>
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                    />
                    Active
                  </label>
                  <label style={{marginLeft: '2rem'}}>
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                    />
                    Featured Testimonial
                  </label>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingTestimonial(null);
                  resetForm();
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTestimonial ? 'Update Testimonial' : 'Add Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialAdmin; 