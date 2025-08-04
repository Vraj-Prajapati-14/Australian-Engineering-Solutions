import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaFilter, FaEye, FaEyeSlash } from 'react-icons/fa';
import { categoriesAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import './CategoryAdmin.css';

const CategoryAdmin = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [categoryTypes, setCategoryTypes] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    isActive: true
  });

  const categoryTypeOptions = [
    { value: 'service', label: 'Service Categories' },
    { value: 'project', label: 'Project Categories' },
    { value: 'blog', label: 'Blog Categories' },
    { value: 'team', label: 'Team Departments' },
    { value: 'testimonial', label: 'Testimonial Categories' }
  ];

  useEffect(() => {
    fetchCategories();
    fetchCategoryTypes();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await categoriesAPI.getAllAdmin();
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryTypes = async () => {
    try {
      const response = await categoriesAPI.getTypes();
      setCategoryTypes(response.data);
    } catch (error) {
      console.error('Error fetching category types:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.type) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingCategory) {
        // Update existing category
        await categoriesAPI.update(editingCategory._id, formData);
        toast.success('Category updated successfully');
      } else {
        // Create new category
        await categoriesAPI.create(formData);
        toast.success('Category created successfully');
      }
      
      setShowForm(false);
      setEditingCategory(null);
      setFormData({ name: '', type: '', isActive: true });
      fetchCategories();
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      type: category.type,
      isActive: category.isActive
    });
    setShowForm(true);
  };

  const handleDelete = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await categoriesAPI.delete(categoryId);
      toast.success('Category deleted successfully');
      fetchCategories();
    } catch (error) {
      toast.error('Failed to delete category');
    }
  };

  const handleToggleStatus = async (category) => {
    try {
      await categoriesAPI.update(category._id, {
        ...category,
        isActive: !category.isActive
      });
      toast.success(`Category ${category.isActive ? 'deactivated' : 'activated'} successfully`);
      fetchCategories();
    } catch (error) {
      toast.error('Failed to update category status');
    }
  };

  const filteredCategories = categories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || category.type === filterType;
    return matchesSearch && matchesType;
  });

  const getTypeLabel = (type) => {
    const option = categoryTypeOptions.find(opt => opt.value === type);
    return option ? option.label : type;
  };

  if (loading) {
    return (
      <div className="category-admin">
        <div className="loading-spinner">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="category-admin">
      <div className="category-header">
        <h1>Category Management</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            setShowForm(true);
            setEditingCategory(null);
            setFormData({ name: '', type: '', isActive: true });
          }}
        >
          <FaPlus /> Add Category
        </button>
      </div>

      <div className="category-filters">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <FaFilter />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="">All Types</option>
            {categoryTypeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editingCategory ? 'Edit Category' : 'Add New Category'}</h2>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingCategory(null);
                  setFormData({ name: '', type: '', isActive: true });
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="category-form">
              <div className="form-group">
                <label>Category Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter category name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Category Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                >
                  <option value="">Select type</option>
                  {categoryTypeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                  Active
                </label>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setShowForm(false);
                  setEditingCategory(null);
                  setFormData({ name: '', type: '', isActive: true });
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCategory ? 'Update' : 'Create'} Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="categories-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  {searchTerm || filterType ? 'No categories found matching your criteria' : 'No categories found'}
                </td>
              </tr>
            ) : (
              filteredCategories.map(category => (
                <tr key={category._id}>
                  <td>{category.name}</td>
                  <td>{getTypeLabel(category.type)}</td>
                  <td>
                    <span className={`status ${category.isActive ? 'active' : 'inactive'}`}>
                      {category.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{new Date(category.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    <button
                      className="btn-icon"
                      onClick={() => handleToggleStatus(category)}
                      title={category.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {category.isActive ? <FaEyeSlash /> : <FaEye />}
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => handleEdit(category)}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => handleDelete(category._id)}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryAdmin;