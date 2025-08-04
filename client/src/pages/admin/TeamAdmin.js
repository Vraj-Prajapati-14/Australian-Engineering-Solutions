import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { teamAPI, uploadAPI } from '../../utils/api';
import axios from 'axios';
import toast from 'react-hot-toast';
import './TeamAdmin.css';

const TeamAdmin = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPosition, setFilterPosition] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: '',
    bio: '',
    experience: '',
    expertise: [],
    email: '',
    phone: '',
    image: '',
    linkedin: '',
    twitter: '',
    featured: false,
    order: 0
  });

  const positions = [
    'CEO & Founder',
    'Senior Mechanical Engineer',
    'HVAC Specialist',
    'CAD Designer',
    'Project Manager',
    'Quality Assurance Engineer',
    'Research & Development',
    'Technical Consultant',
    'Junior Engineer',
    'Intern'
  ];

  useEffect(() => {
    fetchTeam();
    fetchDepartments();
  }, []);

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const response = await teamAPI.getAll();
      setTeam(response.data);
    } catch (error) {
      toast.error('Failed to fetch team members');
      console.error('Error fetching team:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get('/api/team/departments');
      setDepartments(response.data);
    } catch (error) {
      toast.error('Failed to fetch departments');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMember) {
        await teamAPI.update(editingMember._id, formData);
        toast.success('Team member updated successfully');
      } else {
        await teamAPI.create(formData);
        toast.success('Team member added successfully');
      }
      setShowForm(false);
      setEditingMember(null);
      resetForm();
      fetchTeam();
    } catch (error) {
      toast.error(editingMember ? 'Failed to update team member' : 'Failed to add team member');
      console.error('Error saving team member:', error);
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      position: member.position,
      department: member.department || '',
      bio: member.bio,
      experience: member.experience || '',
      expertise: member.expertise || [],
      email: member.email,
      phone: member.phone,
      image: member.image,
      linkedin: member.linkedin,
      twitter: member.twitter,
      featured: member.featured,
      order: member.order
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this team member?')) {
      try {
        await teamAPI.delete(id);
        toast.success('Team member deleted successfully');
        fetchTeam();
      } catch (error) {
        toast.error('Failed to delete team member');
        console.error('Error deleting team member:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      position: '',
      department: '',
      bio: '',
      experience: '',
      expertise: [],
      email: '',
      phone: '',
      image: '',
      linkedin: '',
      twitter: '',
      featured: false,
      order: 0
    });
    setUploadError(''); // Clear upload error on form reset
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

  const filteredTeam = team.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.bio.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = !filterPosition || member.position === filterPosition;
    return matchesSearch && matchesPosition;
  });

  if (loading) {
    return (
      <div className="team-admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading team members...</p>
      </div>
    );
  }

  return (
    <div className="team-admin">
      <div className="team-admin-header">
        <div className="team-admin-title">
          <h1>Team Management</h1>
          <p>Manage your engineering team members and their profiles</p>
        </div>
        <button 
          className="btn btn-primary add-member-btn"
          onClick={() => {
            setShowForm(true);
            setEditingMember(null);
            resetForm();
          }}
        >
          <FaPlus />
          Add Team Member
        </button>
      </div>

      {/* Search and Filter */}
      <div className="team-admin-controls">
        <div className="search-filter-container">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-box">
            <FaFilter />
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
            >
              <option value="">All Positions</option>
              {positions.map(position => (
                <option key={position} value={position}>{position}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Team List */}
      <div className="team-list">
        {filteredTeam.length === 0 ? (
          <div className="no-team">
            <p>No team members found</p>
          </div>
        ) : (
          <div className="team-grid">
            {filteredTeam.map(member => (
              <div key={member._id} className="team-card">
                <div className="team-card-header">
                  <div className="member-avatar">
                    {member.image ? (
                      <img src={member.image} alt={member.name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <p className="member-position">{member.position}</p>
                  </div>
                  <div className="member-actions">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(member)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(member._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
                <div className="team-card-content">
                  <p className="member-bio">{member.bio}</p>
                  <div className="member-contact">
                    {member.email && (
                      <div className="contact-item">
                        <strong>Email:</strong> {member.email}
                      </div>
                    )}
                    {member.phone && (
                      <div className="contact-item">
                        <strong>Phone:</strong> {member.phone}
                      </div>
                    )}
                  </div>
                  <div className="member-social">
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                        LinkedIn
                      </a>
                    )}
                    {member.twitter && (
                      <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="social-link twitter">
                        Twitter
                      </a>
                    )}
                  </div>
                  {member.featured && <span className="featured-badge">Featured</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Team Member Form */}
      {showForm && (
        <div className="team-form-overlay">
          <div className="team-form-modal">
            <div className="team-form-header">
              <h2>{editingMember ? 'Edit Team Member' : 'Add New Team Member'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingMember(null);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="team-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="position">Position *</label>
                  <select
                    id="position"
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    required
                  >
                    <option value="">Select Position</option>
                    {positions.map(position => (
                      <option key={position} value={position}>{position}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="department">Department *</label>
                  <select
                    id="department"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dep => (
                      <option key={dep._id} value={dep._id}>{dep.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    placeholder="email@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+61 412 345 678"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio *</label>
                <textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  rows="4"
                  required
                  placeholder="Brief description of the team member's expertise and experience..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="experience">Experience *</label>
                  <input
                    type="text"
                    id="experience"
                    value={formData.experience}
                    onChange={e => setFormData({ ...formData, experience: e.target.value })}
                    required
                    placeholder="e.g. 10 years in mechanical design"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="expertise">Expertise (comma separated) *</label>
                  <input
                    type="text"
                    id="expertise"
                    value={formData.expertise.join(', ')}
                    onChange={e => setFormData({ ...formData, expertise: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    required
                    placeholder="e.g. CAD, FEA, HVAC"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="form-group">
                <label htmlFor="image">Profile Image</label>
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
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="linkedin">LinkedIn URL</label>
                  <input
                    type="url"
                    id="linkedin"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="twitter">Twitter URL</label>
                  <input
                    type="url"
                    id="twitter"
                    value={formData.twitter}
                    onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                    placeholder="https://twitter.com/username"
                  />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  />
                  Featured Team Member
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingMember(null);
                  resetForm();
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingMember ? 'Update Team Member' : 'Add Team Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamAdmin; 