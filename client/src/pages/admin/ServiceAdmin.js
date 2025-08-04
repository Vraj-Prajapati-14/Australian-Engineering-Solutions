import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { servicesAPI, uploadAPI, categoriesAPI } from '../../utils/api';
import { validateAndFormatFormData, formatErrorMessage } from '../../utils/formValidation';
import toast from 'react-hot-toast';
import './ServiceAdmin.css';

const ServiceAdmin = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    detailedDescription: '',
    features: '', // comma or newline separated, will convert to array
    benefits: '', // comma or newline separated, will convert to array
    image: '',
    icon: '',
    slug: '',
    isActive: true,
    order: 0,
    metaTitle: '',
    metaDescription: '',
    keywords: '', // comma separated, will convert to array
    featured: false
  });

  useEffect(() => {
    fetchServices();
    fetchCategories();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await servicesAPI.getAll();
      setServices(response.data);
    } catch (error) {
      toast.error('Failed to fetch services');
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getByType('service');
      setCategories(response.data.map(cat => cat.name));
    } catch (error) {
      toast.error('Failed to fetch categories');
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use the validation utility
    const validation = validateAndFormatFormData(formData, 'service');
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    try {
      const submitData = {
        ...validation.data,
        isFeatured: formData.featured
      };
      
      if (editingService) {
        await servicesAPI.update(editingService._id, submitData);
        toast.success('Service updated successfully');
      } else {
        await servicesAPI.create(submitData);
        toast.success('Service created successfully');
      }
      setShowForm(false);
      setEditingService(null);
      resetForm();
      fetchServices();
    } catch (error) {
      const message = formatErrorMessage(error);
      toast.error(message);
      console.error('Error saving service:', error);
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title || '',
      category: service.category || '',
      description: service.description || '',
      detailedDescription: service.detailedDescription || '',
      features: service.features ? service.features.join('\n') : '',
      benefits: service.benefits ? service.benefits.join('\n') : '',
      image: service.image || '',
      icon: service.icon || '',
      slug: service.slug || '',
      isActive: service.isActive !== false,
      order: service.order || 0,
      metaTitle: service.metaTitle || service.title || '',
      metaDescription: service.metaDescription || service.description || '',
      keywords: service.keywords ? service.keywords.join(',') : '',
      featured: service.featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await servicesAPI.delete(id);
        toast.success('Service deleted successfully');
        fetchServices();
      } catch (error) {
        toast.error('Failed to delete service');
        console.error('Error deleting service:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      description: '',
      detailedDescription: '',
      features: '', // comma or newline separated, will convert to array
      benefits: '', // comma or newline separated, will convert to array
      image: '',
      icon: '',
      slug: '',
      isActive: true,
      order: 0,
      metaTitle: '',
      metaDescription: '',
      keywords: '', // comma separated, will convert to array
      featured: false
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

  const handleIconUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    const formDataObj = new FormData();
    formDataObj.append('image', file);
    try {
      const response = await uploadAPI.uploadImage(formDataObj);
      setFormData({ ...formData, icon: response.data.url });
    } catch (error) {
      setUploadError('Icon upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || service.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="service-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading services...</p>
      </div>
    );
  }

  return (
    <div className="service-admin">
      <div className="service-admin-header">
        <div className="service-admin-title">
          <h1>Services Management</h1>
          <p>Manage your engineering services and offerings</p>
        </div>
        <button 
          className="btn btn-primary add-service-btn"
          onClick={() => {
            setShowForm(true);
            setEditingService(null);
            resetForm();
          }}
        >
          <FaPlus />
          Add New Service
        </button>
      </div>

      {/* Search and Filter */}
      <div className="service-admin-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search services..."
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

      {/* Services List */}
      <div className="services-list">
        {filteredServices.length === 0 ? (
          <div className="no-services">
            <p>No services found</p>
          </div>
        ) : (
          <div className="services-grid">
            {filteredServices.map(service => (
              <div key={service._id} className="service-card">
                <div className="service-card-header">
                  <h3>{service.title}</h3>
                  <div className="service-actions">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => window.open(`/services/${service.slug}`, '_blank')}
                    >
                      <FaEye />
                    </button>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(service)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(service._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <div className="service-card-content">
                  <p className="service-description">{service.description}</p>
                  <div className="service-meta">
                    <span className="service-category">{service.category}</span>
                    {service.featured && <span className="featured-badge">Featured</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Service Form */}
      {showForm && (
        <div className="service-form-overlay">
          <div className="service-form-modal">
            <div className="service-form-header">
              <h2>{editingService ? 'Edit Service' : 'Add New Service'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingService(null);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="service-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Service Title *</label>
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
              <div className="form-group">
                <label htmlFor="description">Short Description *</label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="2"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="detailedDescription">Detailed Description *</label>
                <textarea
                  id="detailedDescription"
                  value={formData.detailedDescription}
                  onChange={(e) => setFormData({...formData, detailedDescription: e.target.value})}
                  rows="4"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="features">Features (comma or newline separated)</label>
                  <textarea
                    id="features"
                    value={formData.features}
                    onChange={(e) => setFormData({...formData, features: e.target.value})}
                    rows="3"
                    placeholder="Enter features, one per line or comma separated"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="benefits">Benefits (comma or newline separated)</label>
                  <textarea
                    id="benefits"
                    value={formData.benefits}
                    onChange={(e) => setFormData({...formData, benefits: e.target.value})}
                    rows="3"
                    placeholder="Enter benefits, one per line or comma separated"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="image">Service Image *</label>
                  <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    required={!formData.image}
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
                  <label htmlFor="icon">Service Icon (Optional)</label>
                  <input
                    type="file"
                    id="icon"
                    accept="image/*"
                    onChange={handleIconUpload}
                    disabled={uploading}
                  />
                  {uploading && <div className="uploading-text">Uploading...</div>}
                  {uploadError && <div className="error-text">{uploadError}</div>}
                  {formData.icon && (
                    <div className="image-preview">
                      <img src={formData.icon} alt="Preview" style={{ maxWidth: '120px', marginTop: '8px', borderRadius: '8px' }} />
                    </div>
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="slug">Slug *</label>
                  <input
                    type="text"
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({...formData, slug: e.target.value})}
                    required
                    placeholder="service-title"
                  />
                </div>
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
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="metaTitle">Meta Title *</label>
                  <input
                    type="text"
                    id="metaTitle"
                    value={formData.metaTitle}
                    onChange={(e) => setFormData({...formData, metaTitle: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="metaDescription">Meta Description *</label>
                  <input
                    type="text"
                    id="metaDescription"
                    value={formData.metaDescription}
                    onChange={(e) => setFormData({...formData, metaDescription: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="keywords">Keywords (comma separated)</label>
                <input
                  type="text"
                  id="keywords"
                  value={formData.keywords}
                  onChange={(e) => setFormData({...formData, keywords: e.target.value})}
                  placeholder="keyword1, keyword2, ..."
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
                    checked={formData.featured}
                    onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  />
                  Featured Service
                </label>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingService(null);
                  resetForm();
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingService ? 'Update Service' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceAdmin; 