import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { projectsAPI, uploadAPI, categoriesAPI } from '../../utils/api';
import { validateAndFormatFormData, formatErrorMessage } from '../../utils/formValidation';
import toast from 'react-hot-toast';
import './ProjectAdmin.css';

const ProjectAdmin = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    detailedDescription: '',
    category: '',
    client: '',
    location: '',
    duration: '',
    technologies: '',
    mainImage: '',
    featured: false,
    slug: '',
    projectUrl: '',
    challenges: '',
    solutions: '',
    results: '',
    images: [],
    keywords: '',
    metaTitle: '',
    metaDescription: ''
  });

  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectsAPI.getAll();
      setProjects(response.data);
    } catch (error) {
      toast.error('Failed to fetch projects');
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getByType('project');
      setCategories(response.data.map(cat => cat.name));
    } catch (error) {
      toast.error('Failed to fetch categories');
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use the validation utility
    const validation = validateAndFormatFormData(formData, 'project');
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    try {
      const submitData = {
        ...validation.data,
        isFeatured: formData.featured
      };

      if (editingProject) {
        await projectsAPI.update(editingProject._id, submitData);
        toast.success('Project updated successfully');
      } else {
        await projectsAPI.create(submitData);
        toast.success('Project created successfully');
      }
      setShowForm(false);
      setEditingProject(null);
      resetForm();
      fetchProjects();
    } catch (error) {
      const message = formatErrorMessage(error);
      toast.error(message);
      console.error('Error saving project:', error);
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      description: project.description || '',
      detailedDescription: project.detailedDescription || '',
      category: project.category || '',
      client: project.client || '',
      location: project.location || '',
      duration: project.duration || '',
      technologies: project.technologies ? project.technologies.join(', ') : '',
      mainImage: project.mainImage || '',
      featured: project.isFeatured || false,
      slug: project.slug || '',
      projectUrl: project.projectUrl || '',
      challenges: project.challenges ? project.challenges.join(', ') : '',
      solutions: project.solutions ? project.solutions.join(', ') : '',
      results: project.results ? project.results.join(', ') : '',
      images: project.images || [],
      keywords: project.keywords ? project.keywords.join(', ') : '',
      metaTitle: project.metaTitle || project.title || '',
      metaDescription: project.metaDescription || project.description || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectsAPI.delete(id);
        toast.success('Project deleted successfully');
        fetchProjects();
      } catch (error) {
        toast.error('Failed to delete project');
        console.error('Error deleting project:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      detailedDescription: '',
      category: '',
      client: '',
      location: '',
      duration: '',
      technologies: '',
      mainImage: '',
      featured: false,
      slug: '',
      projectUrl: '',
      challenges: '',
      solutions: '',
      results: '',
      images: [],
      keywords: '',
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
      setFormData(prev => ({ ...prev, images: [...prev.images, response.data.url] }));
    } catch (error) {
      setUploadError('Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleMainImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    const formDataObj = new FormData();
    formDataObj.append('image', file);
    try {
      const response = await uploadAPI.uploadImage(formDataObj);
      setFormData(prev => ({ ...prev, mainImage: response.data.url }));
    } catch (error) {
      setUploadError('Main image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || project.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="project-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="project-admin">
      <div className="project-admin-header">
        <div className="project-admin-title">
          <h1>Projects Management</h1>
          <p>Manage your engineering projects and portfolio</p>
        </div>
        <button 
          className="btn btn-primary add-project-btn"
          onClick={() => {
            setShowForm(true);
            setEditingProject(null);
            resetForm();
          }}
        >
          <FaPlus />
          Add New Project
        </button>
      </div>

      {/* Search and Filter */}
      <div className="project-admin-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search projects..."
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

      {/* Projects List */}
      <div className="projects-list">
        {filteredProjects.length === 0 ? (
          <div className="no-projects">
            <p>No projects found</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <div key={project._id} className="project-card">
                <div className="project-card-header">
                  <h3>{project.title}</h3>
                  <div className="project-actions">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => window.open(`/portfolio/${project.slug}`, '_blank')}
                    >
                      <FaEye />
                    </button>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(project)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(project._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <div className="project-card-content">
                  <p className="project-description">{project.description}</p>
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    {project.client && <span className="project-client">Client: {project.client}</span>}
                    {project.featured && <span className="featured-badge">Featured</span>}
                  </div>
                  {project.completionDate && (
                    <div className="project-date">
                      Completed: {new Date(project.completionDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Project Form */}
      {showForm && (
        <div className="project-form-overlay">
          <div className="project-form-modal">
            <div className="project-form-header">
              <h2>{editingProject ? 'Edit Project' : 'Add New Project'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingProject(null);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="project-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Project Title *</label>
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
                  <label htmlFor="client">Client *</label>
                  <input
                    type="text"
                    id="client"
                    value={formData.client}
                    onChange={(e) => setFormData({...formData, client: e.target.value})}
                    placeholder="Client name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="Project location"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="duration">Duration *</label>
                  <input
                    type="text"
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    placeholder="e.g., 6 months, 1 year"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="completionDate">Completion Date</label>
                  <input
                    type="date"
                    id="completionDate"
                    value={formData.completionDate}
                    onChange={(e) => setFormData({...formData, completionDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Short Description *</label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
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

              <div className="form-group">
                <label htmlFor="technologies">Technologies Used</label>
                <textarea
                  id="technologies"
                  value={formData.technologies}
                  onChange={(e) => setFormData({...formData, technologies: e.target.value})}
                  rows="3"
                  placeholder="List technologies used (one per line)"
                />
              </div>

              {/* Main Image Upload */}
              <div className="form-group">
                <label htmlFor="mainImage">Main Project Image *</label>
                <input
                  type="file"
                  id="mainImage"
                  accept="image/*"
                  onChange={handleMainImageUpload}
                  disabled={uploading}
                  required={!formData.mainImage}
                />
                {uploading && <div className="uploading-text">Uploading...</div>}
                {uploadError && <div className="error-text">{uploadError}</div>}
                {formData.mainImage && (
                  <div className="image-preview">
                    <img src={formData.mainImage} alt="Preview" style={{ maxWidth: '120px', marginTop: '8px', borderRadius: '8px' }} />
                  </div>
                )}
              </div>

              {/* Additional Images Upload */}
              <div className="form-group">
                <label htmlFor="image">Additional Project Images</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                />
                {uploading && <div className="uploading-text">Uploading...</div>}
                {uploadError && <div className="error-text">{uploadError}</div>}
                {formData.images && formData.images.length > 0 && (
                  <div className="image-preview-list">
                    {formData.images.map((imageUrl, index) => (
                      <div key={index} className="image-preview-item">
                        <img src={imageUrl} alt={`Preview ${index + 1}`} style={{ maxWidth: '120px', marginTop: '8px', borderRadius: '8px' }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="challenges">Challenges</label>
                <textarea
                  id="challenges"
                  value={formData.challenges}
                  onChange={(e) => setFormData({...formData, challenges: e.target.value})}
                  rows="3"
                  placeholder="List challenges faced (one per line)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="solutions">Solutions</label>
                <textarea
                  id="solutions"
                  value={formData.solutions}
                  onChange={(e) => setFormData({...formData, solutions: e.target.value})}
                  rows="3"
                  placeholder="List solutions implemented (one per line)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="results">Results</label>
                <textarea
                  id="results"
                  value={formData.results}
                  onChange={(e) => setFormData({...formData, results: e.target.value})}
                  rows="3"
                  placeholder="List key results (one per line)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="keywords">Keywords</label>
                <input
                  type="text"
                  id="keywords"
                  value={formData.keywords}
                  onChange={(e) => setFormData({...formData, keywords: e.target.value})}
                  placeholder="Comma-separated keywords"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="projectUrl">Project URL</label>
                  <input
                    type="url"
                    id="projectUrl"
                    value={formData.projectUrl}
                    onChange={(e) => setFormData({...formData, projectUrl: e.target.value})}
                    placeholder="https://example.com/project"
                  />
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
                    placeholder="project-name"
                    required
                  />
                </div>
                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                    />
                    Featured Project
                  </label>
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
                    placeholder="SEO title for search engines"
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
                    placeholder="SEO description for search engines"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingProject(null);
                  resetForm();
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProject ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectAdmin; 